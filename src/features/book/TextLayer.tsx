import type { TextLayer as TextLayerRecord } from '../../api';
import { useCssVars } from '../../theme';
import styles from './TextLayer.module.css';

export interface TextLayerProps {
  text: string;
  layer?: TextLayerRecord | null;
  /** overlay = positioned over the image by its box; panel = fills the layout's text area. */
  mode: 'overlay' | 'panel';
}

const percent = (share: number) => `${(share * 100).toFixed(2)}%`;

/**
 * The words on a page: live text over or beside the image, never drawn into it.
 * Per-page style picks from the book theme's tokens; position is a share of the page.
 */
export const TextLayer = ({ text, layer, mode }: TextLayerProps) => {
  const style = layer?.style;
  const box = layer?.box;
  const ref = useCssVars<HTMLDivElement>({
    '--tl-x': box && mode === 'overlay' ? percent(box.x) : undefined,
    '--tl-y': box && mode === 'overlay' ? percent(box.y) : undefined,
    '--tl-w': box && mode === 'overlay' ? percent(box.width) : undefined,
    '--tl-h': box && mode === 'overlay' ? percent(box.height) : undefined,
    '--tl-custom-colour': style?.colour === 'custom' ? (style.customColour ?? undefined) : undefined,
  });
  return (
    <div
      ref={ref}
      className={styles.layer}
      data-mode={mode}
      data-font={style?.font ?? 'theme'}
      data-size={style?.size ?? 'theme'}
      data-colour={style?.colour ?? 'theme-text'}
      data-backing={style?.backing ?? 'theme-box'}
      data-align={style?.align ?? 'left'}
    >
      <p className={styles.words}>{text}</p>
    </div>
  );
};
