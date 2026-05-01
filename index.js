export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace('/tmdb_poster/', '');
    const proxyUrl = `https://image.tmdb.org/t/p/${path}`;
    const response = await fetch(proxyUrl);
    return response;
  }
}
