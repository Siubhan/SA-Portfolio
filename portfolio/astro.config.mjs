import { defineConfig } from 'astro/config';

const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'Siubhan/Siubhan.github.io').split('/');
const host = owner.toLowerCase() + '.github.io';
export default defineConfig({
  site: 'https://' + host,
  base: repo.toLowerCase() === host ? '/' : '/' + repo + '/',
});
