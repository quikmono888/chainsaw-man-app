## Packages
framer-motion | For smooth sliding panels and aggressive anime-style animations
lucide-react | For UI icons (already in stack, but noting usage)

## Notes
- Theme is strictly dark mode, grunge/neon aesthetic.
- The video player uses heuristics (timeout) and user-action fallbacks for X-Frame-Options/CORS issues since true detection is blocked by browsers.
- LocalStorage key `csm_video_blocked` is used for the video toggle feature.
- Assuming `@shared/schema` exports `Episode` and `Demon` types based on the provided schema.
