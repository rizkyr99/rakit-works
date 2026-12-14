import Image from 'next/image';
import { DASHBOARD_IMAGE } from '@/lib/copy';

/** Real product screenshot in a small browser frame, tilted on a soft grey stage. */
export default function TiltedUi({
  url,
  size = 'lg',
  sizes,
}: {
  url?: string;
  size?: 'lg' | 'sm';
  sizes: string;
}) {
  const lg = size === 'lg';
  return (
    <div className="cal-ui-tilted w-full overflow-hidden rounded-xl bg-white">
      <div
        className={`flex items-center justify-between border-b border-cal-200 bg-cal-100 ${lg ? 'h-6 px-3' : 'h-5 px-2.5'}`}
      >
        <div className={`flex items-center ${lg ? 'gap-1.5' : 'gap-1'}`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`rounded-full bg-cal-300 ${lg ? 'h-2 w-2' : 'h-1.5 w-1.5'}`} />
          ))}
        </div>
        {url && <span className="font-mono text-[10px] text-cal-400">{url}</span>}
      </div>
      <Image
        src={DASHBOARD_IMAGE.src}
        alt={DASHBOARD_IMAGE.alt}
        width={DASHBOARD_IMAGE.width}
        height={DASHBOARD_IMAGE.height}
        sizes={sizes}
        priority={lg}
        className="block h-auto w-full object-cover object-left-top"
      />
    </div>
  );
}
