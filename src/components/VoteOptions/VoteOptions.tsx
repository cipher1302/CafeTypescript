import css from "./VoteOptions.module.css";
import type { VoteType } from "./types/votes.ts";

type Props = {
  onClick: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
};

const VoteOptions = ({ onClick, onReset, canReset }: Props) => {
  return (
    <div className={css.container}>
      <button onClick={() => onClick("good")} className={css.button}>
        Good
      </button>
      <button onClick={() => onClick("neutral")} className={css.button}>
        Neutral
      </button>
      <button onClick={() => onClick("bad")} className={css.button}>
        Bad
      </button>
      {canReset && (
        <button onClick={onReset} className={`${css.button} ${css.reset}`}>
          Reset
        </button>
      )}
    </div>
  );
};

export default VoteOptions;
