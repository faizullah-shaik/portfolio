// Serves the static export, adding HTTP Range support for the hero video.
// iOS Safari refuses to play <video> unless the server answers Range requests with 206.
export default {
  async fetch(request, env) {
    const range = request.headers.get("Range");
    const headers = new Headers(request.headers);
    headers.delete("Range");
    const res = await env.ASSETS.fetch(new Request(request.url, { method: "GET", headers }));
    if (res.status !== 200) return res;

    const out = new Headers(res.headers);
    out.set("Accept-Ranges", "bytes");
    out.set("Cache-Control", "public, max-age=86400");

    const body = await res.arrayBuffer();
    const size = body.byteLength;
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === "" && m[2] === "")) {
      out.set("Content-Length", String(size));
      return new Response(request.method === "HEAD" ? null : body, { status: 200, headers: out });
    }

    let start, end;
    if (m[1] === "") {
      // suffix range: last N bytes
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (start >= size || start > end) {
      out.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers: out });
    }
    out.set("Content-Range", `bytes ${start}-${end}/${size}`);
    out.set("Content-Length", String(end - start + 1));
    return new Response(request.method === "HEAD" ? null : body.slice(start, end + 1), { status: 206, headers: out });
  },
};
