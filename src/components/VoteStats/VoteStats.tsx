import css from "./VoteStats.module.css";
import type { VoteRecord } from "../VoteOptions/types/votes";

type Props = {
  votes: VoteRecord;
  total: number;
  positive: number;
};

const VoteStats = ({ votes, total, positive }: Props) => {
  return (
    <div className={css.container}>
      <p className={css.stat}>
        Good: <strong>{votes.good}</strong>
      </p>
      <p className={css.stat}>
        Neutral: <strong>{votes.neutral}</strong>
      </p>
      <p className={css.stat}>
        Bad: <strong>{votes.bad}</strong>
      </p>
      <p className={css.stat}>
        Total: <strong>{total}</strong>
      </p>
      <p className={css.stat}>
        Positive: <strong>{positive}%</strong>
      </p>
    </div>
  );
};

export default VoteStats;
