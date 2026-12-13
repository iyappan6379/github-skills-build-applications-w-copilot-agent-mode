import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = {
  teamName: string;
  totalPoints: number;
  rank: number;
};

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard')
      .then((data) => setEntries(data.leaderboard))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load leaderboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Leaderboard" description="Compare team point totals." status="Loading leaderboard..." />;
  if (error) return <CapabilityCard title="Leaderboard" description="Compare team point totals." alert={error} />;
  if (entries.length === 0) return <CapabilityCard title="Leaderboard" description="Compare team point totals." status="No leaderboard rankings or scores yet." />;

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      <ol className="list-group list-group-numbered">
        {entries.map((entry) => (
          <li className="list-group-item d-flex justify-content-between" key={`${entry.teamName}-${entry.rank}`}>
            <span>{entry.teamName}</span><strong>{entry.totalPoints}</strong>
          </li>
        ))}
      </ol>
    </CapabilityCard>
  );
}
