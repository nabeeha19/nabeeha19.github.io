/** Static export: the site is plain HTML, CSS and one vector still, so it can live on GitHub Pages or any static host. */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
