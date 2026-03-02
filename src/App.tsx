import { useState } from "react";
import "./App.css";
import CafeInfo from "./components/CafeInfo/CafeInfo";
import VoteOptions from "./components/VoteOptions/VoteOptions";
import type {
  VoteType,
  VoteRecord,
} from "./components/VoteOptions/types/votes";
import VoteStats from "./components/VoteStats/VoteStats";
import Notification from "./components/Notification/Notification";

function App() {
  const [votes, setVotes] = useState<VoteRecord>({
    good: 0,
    bad: 0,
    neutral: 0,
  });

  const handleVote = (type: VoteType) => {
    setVotes((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
  };

  const handleReset = () => {
    setVotes({
      good: 0,
      bad: 0,
      neutral: 0,
    });
  };

  const totalVotes: number = votes.good + votes.bad + votes.neutral;
  const positiveRate: number = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;

  return (
    <>
      <CafeInfo />
      <VoteOptions
        onClick={handleVote}
        onReset={handleReset}
        canReset={totalVotes > 0}
      />
      {totalVotes > 0 ? (
        <VoteStats votes={votes} total={totalVotes} positive={positiveRate} />
      ) : (
        <Notification />
      )}
    </>
  );
}

export default App;
