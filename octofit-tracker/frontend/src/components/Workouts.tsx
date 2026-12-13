import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Workout = {
  title: string;
  focus?: string;
  reason?: string;
};

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ suggestions: Workout[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => setWorkouts(data.suggestions))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load workout suggestions'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." status="Loading workout suggestions..." />;
  if (error) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." alert={error} />;
  if (workouts.length === 0) return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." status="No workout suggestions yet." />;

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      <ul className="list-group">
        {workouts.map((workout, index) => (
          <li className="list-group-item" key={`${workout.title}-${index}`}>
            <strong>{workout.title}</strong>{workout.reason ? ` - ${workout.reason}` : ''}
          </li>
        ))}
      </ul>
    </CapabilityCard>
  );
}
