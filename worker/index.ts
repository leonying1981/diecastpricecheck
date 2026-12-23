interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Canonicalize www.diecastpricecheck.com -> https://diecastpricecheck.com
    if (url.hostname === 'www.diecastpricecheck.com') {
      url.hostname = 'diecastpricecheck.com';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
