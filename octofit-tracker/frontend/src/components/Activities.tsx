import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = {
  type: string;
  minutes?: number;
  points?: number;
};

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Unable to load activities'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Activities" description="Track student activity minutes and points." status="Loading activities..." />;
  if (error) return <CapabilityCard title="Activities" description="Track student activity minutes and points." alert={error} />;
  if (activities.length === 0) return <CapabilityCard title="Activities" description="Track student activity minutes and points." status="No activities yet." />;

  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points.">
      <ul className="list-group">
        {activities.map((activity, index) => (
          <li className="list-group-item" key={`${activity.type}-${index}`}>
            {activity.type}{typeof activity.minutes === 'number' ? ` - ${activity.minutes} minutes` : ''}{typeof activity.points === 'number' ? ` - ${activity.points} points` : ''}
          </li>
        ))}
      </ul>
    </CapabilityCard>
  );
}
