import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = {
  name: string;
  mascot?: string;
  members?: string[];
};

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load teams'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Teams" description="Manage teams and members." status="Loading teams..." />;
  if (error) return <CapabilityCard title="Teams" description="Manage teams and members." alert={error} />;
  if (teams.length === 0) return <CapabilityCard title="Teams" description="Manage teams and members." status="No teams yet." />;

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      <ul className="list-group">
        {teams.map((team, index) => (
          <li className="list-group-item" key={`${team.name}-${index}`}>
            {team.name}{team.mascot ? ` - ${team.mascot}` : ''}
            {team.members?.length ? ` (${team.members.length} members)` : ''}
          </li>
        ))}
      </ul>
    </CapabilityCard>
  );
}
