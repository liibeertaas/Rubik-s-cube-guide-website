import { CubePlayer, type CubePlayerProps } from './CubePlayer';

export interface CubeDiagramProps extends Omit<CubePlayerProps, 'controls' | 'visualization'> {
  /** Pre-rendered static image (SEO/table previews) — skips loading cubing.js entirely. */
  imageFallbackUrl?: string;
  alt?: string;
}

export function CubeDiagram({ imageFallbackUrl, alt = '', size = 160, ...rest }: CubeDiagramProps) {
  if (imageFallbackUrl) {
    return (
      <img
        src={imageFallbackUrl}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        className={rest.className}
      />
    );
  }

  return <CubePlayer {...rest} size={size} visualization="2D-LL" controls={false} />;
}
