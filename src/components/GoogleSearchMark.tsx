// Official Google G (full color): https://about.google/brand-resource-center/brand-elements/
// The prerenderer copies the original only for an approved public build.
const preview = import.meta.env.MODE === 'development' || import.meta.env.MODE === 'test';

export default function GoogleSearchMark({ children }: { children: React.ReactElement }) {
  if (!preview && import.meta.env.VITE_GOOGLE_G_APPROVED !== 'true') return children;
  const src = preview ? '/src/assets/google-g.png' : '/assets/google-g.png';
  return (
    <img className="google-search-mark" src={src} width={48} height={48}
      alt="" aria-hidden="true" loading="lazy" decoding="async" />
  );
}
