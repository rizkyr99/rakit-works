import Image from 'next/image';
import type { CaseStudy } from '@/lib/copy';

/**
 * Real product screenshot, tilted on a soft grey stage.
 * Landscape images sit in a small browser frame; portrait images sit in a phone frame
 * so the whole screen stays visible instead of being cropped to its top corner.
 */
export default function TiltedUi({
  image,
  url,
  size = 'lg',
  sizes,
}: {
  image: CaseStudy['image'];
  url?: string;
  size?: 'lg' | 'sm';
  sizes: string;
}) {
  const lg = size === 'lg';
  const portrait = image.height > image.width;

  if (portrait) {
    return (
      // Phone is taller than the stage on purpose: the stage crops its lower half, like a close-up.
      <div className="flex h-full items-start justify-center pt-[4%]">
        <div
          className={`cal-ui-tilted-portrait relative aspect-[9/19] shrink-0 overflow-hidden rounded-[26px] border-[6px] border-neutral-900 bg-white ${
            lg ? 'w-[46%]' : 'w-[56%]'
          }`}
        >
          <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-[30%] -translate-x-1/2 rounded-full bg-neutral-900" />
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={lg ? '360px' : '240px'}
            priority={lg}
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`${lg ? 'cal-ui-tilted' : 'cal-ui-closeup'} w-full overflow-hidden rounded-xl bg-white`}>
      <div
        className={`flex items-center justify-between border-b border-cal-200 bg-cal-100 ${lg ? 'h-6 px-3' : 'h-5 px-2.5'}`}
      >
        <div className={`flex items-center ${lg ? 'gap-1.5' : 'gap-1'}`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`rounded-full bg-cal-300 ${lg ? 'h-2 w-2' : 'h-1.5 w-1.5'}`} />
          ))}
        </div>
        {url && <span className="font-mono text-[10px] text-cal-500">{url}</span>}
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={lg}
        className="block h-auto w-full object-cover object-left-top"
      />
    </div>
  );
}
