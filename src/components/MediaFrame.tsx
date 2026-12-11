import {useState} from 'react';
import {Monitor} from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-video',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-2xl nova-surface ${className}`}>
      <div className={`relative w-full overflow-hidden bg-slate-100 dark:bg-[#0D1119] ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#10141C] dark:to-[#161C27] p-8 text-center">
            <Monitor className="h-8 w-8 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-slate-200/80 dark:border-white/[0.07] px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
