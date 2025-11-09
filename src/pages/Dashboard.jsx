import React, { useEffect, useState } from 'react';
import { fetchMetrics, fetchResponses } from '../api/api';
import DashboardCard from '../components/DashboardCard';
import LineChart from '../components/LineChart';
import ResponseTable from '../components/ResponseTable';
import Loader from '../components/Loader';
import PieChartComponent from '../components/PieChart';
import TopIssues from '../components/TopIssues';
import ActivityFeed from '../components/ActivityFeed';
import BarChartResponses from '../components/BarChartResponses';
import ScoreGauge from '../components/ScoreGauge';
import CommentsList from '../components/CommentsList';
import SentimentSummary from '../components/SentimentSummary';
import Sparkline from '../components/Sparkline';
import {
  mockDistribution,
  mockIssues,
  mockActivities,
  mockSurveys,
  mockWeekly,
  mockSentiment,
  mockRecentComments,
} from '../data';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const m = await fetchMetrics();
      const r = (await fetchResponses()).data || (await fetchResponses());
      if (mounted) {
        setMetrics(m?.data ?? m);
        // fetchResponses returns {data: [...] } when using simulate; normalize
        setResponses(Array.isArray(r) ? r : r?.data ?? r ?? []);
        setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, []);

  if (loading) return <Loader />;

  const kpis = metrics?.kpis ?? { csat_avg: '-', count: '-' };
  const trend = metrics?.trend ?? [];

  return (
    <div className="pt-16 p-6 md:ml-64">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <DashboardCard title="Average CSAT" value={`${kpis.csat_avg} / 5`} subtitle="Based on latest responses" />
          <DashboardCard title="Total Responses" value={kpis.count} subtitle="All time responses" />
          <DashboardCard title="Active Surveys" value={metrics?.surveys_count ?? mockSurveys.length} subtitle="Currently active" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <div className="lg:col-span-2 space-y-4">
            <LineChart data={trend} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <BarChartResponses data={mockWeekly} />
              </div>
              <div className="md:col-span-1 space-y-4">
                <ScoreGauge score={kpis.csat_avg} />
                <SentimentSummary sentiment={mockSentiment} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4">
            <PieChartComponent data={mockDistribution} />
            <TopIssues issues={mockIssues} />
            <ActivityFeed activities={mockActivities} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <CommentsList comments={mockRecentComments} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
