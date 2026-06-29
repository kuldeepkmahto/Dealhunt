import { useEffect, useState } from 'react';
import api from '../lib/api.js';

export default function usePriceAlert() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/api/alerts')
      .then(({ data }) => setAlerts(data.alerts || []))
      .finally(() => setLoading(false));
  }, []);

  async function createAlert(payload) {
    const { data } = await api.post('/api/alerts/set', payload);
    setAlerts(data.alerts || []);
    return data.alert;
  }

  return { alerts, loading, createAlert };
}
