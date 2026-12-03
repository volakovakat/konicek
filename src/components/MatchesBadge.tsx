type MatchesBadgeProps = {
  count: number;
};

/** Počítadlo shod v hlavičce. Obrazovka se seznamem shod přijde později. */
export function MatchesBadge({ count }: MatchesBadgeProps) {
  return (
    <p
      className="rounded-pill border-rose-light bg-paper shadow-button flex items-center gap-1.5 border-2 px-3 py-1.5 text-sm font-bold whitespace-nowrap max-[360px]:gap-1 max-[360px]:px-2.5"
    >
      <span aria-hidden="true">💘</span>
      <span>
        Shody <span className="text-rose-dark">({count})</span>
      </span>
    </p>
  );
}
