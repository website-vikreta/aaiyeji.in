# चि. धुर्य जावळ invite

- Live: https://to-dhurya-jawal.vercel.app (deployed from `site/` with the Vercel CLI) and https://aaiyeji.in/to-dhurya-jawal
- `site/` is the source; `public/to-dhurya-jawal/` is the same files plus `<base href="/to-dhurya-jawal/">` so the relative paths work under aaiyeji.in. After a change, copy `site/` there again and keep that line.
- Not in this repo on purpose (the repo is public): the child's original photos (`client/photos`, `client/cutouts`, `video/photos`), the client's card scans and reference video, and `video/reel.mp4` (102 MB, over GitHub's limit). They stay in `website-v/to-dhurya-jawal/`.
- The rendered 15 s video (`video/jawal15.mp4`, `jawal15-whatsapp.mp4`) is not in the repo: rebuild it with the command at the top of `video/jawal15.html`, or take it from `website-v/to-dhurya-jawal/video/`.
