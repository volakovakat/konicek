import type { Ref } from "react";

type MatchesBadgeProps = {
  count: number;
  onOpen: () => void;
  ref?: Ref<HTMLButtonElement>;
};

/** Počítadlo shod v hlavičce; kliknutím otevře obrazovku „Tvoje shody“. */
export function MatchesBadge({ count, onOpen, ref }: MatchesBadgeProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Tvoje shody (${count})`}
      className="rounded-pill border-rose-light bg-paper shadow-button hover:border-rose focus-visible:outline-carrot flex items-center gap-1.5 border-2 px-3 py-1.5 text-sm font-bold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 active:translate-y-0.5 motion-reduce:transition-none max-[360px]:gap-1 max-[360px]:px-2.5"
    >
      <span aria-hidden="true">💘</span>
      <span aria-hidden="true">
        Shody <span className="text-rose-dark">({count})</span>
      </span>
    </button>
  );
}
