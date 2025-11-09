export const mockMetrics = {
  kpis: { csat_avg: 4.2, count: 1280 },
  trend: [
    { date: '2025-10-01', avg: 4.1 },
    { date: '2025-10-02', avg: 4.3 },
    { date: '2025-10-03', avg: 4.2 },
    { date: '2025-10-04', avg: 4.4 },
    { date: '2025-10-05', avg: 4.1 },
  ],
};

export const mockResponses = [
  { id: 1, date: '2025-10-04', rating: 5, comment: 'Excellent service!', survey_id: 1 },
  { id: 2, date: '2025-10-04', rating: 4, comment: 'Very satisfied', survey_id: 2 },
  { id: 3, date: '2025-10-03', rating: 3, comment: 'Average experience', survey_id: 1 },
  { id: 4, date: '2025-10-03', rating: 2, comment: 'Could be better', survey_id: 2 },
  { id: 5, date: '2025-10-02', rating: 5, comment: 'Fantastic support!', survey_id: 1 },
];

export const mockSurveys = [
  { id: 1, title: 'Product Feedback', active: true, created_at: '2025-09-25' },
  { id: 2, title: 'Service Satisfaction', active: false, created_at: '2025-08-12' },
];

export const mockDistribution = [
  { name: '5 stars', value: 540 },
  { name: '4 stars', value: 320 },
  { name: '3 stars', value: 200 },
  { name: '2 stars', value: 120 },
  { name: '1 star', value: 100 },
];

export const mockIssues = [
  { id: 1, title: 'Slow checkout', count: 124 },
  { id: 2, title: 'Missing features', count: 98 },
  { id: 3, title: 'Confusing UI', count: 76 },
  { id: 4, title: 'Payment errors', count: 43 },
];

export const mockActivities = [
  { id: 1, time: '2025-10-05 12:34', text: 'New response: "Excellent service!" (Product Feedback)' },
  { id: 2, time: '2025-10-05 11:10', text: 'Survey "Service Satisfaction" was deactivated' },
  { id: 3, time: '2025-10-04 17:25', text: 'New response: "Very satisfied" (Service Satisfaction)' },
  { id: 4, time: '2025-10-03 09:02', text: 'Exported last 30 days responses' },
];

export const mockWeekly = [
  { date: '2025-10-01', count: 30 },
  { date: '2025-10-02', count: 45 },
  { date: '2025-10-03', count: 38 },
  { date: '2025-10-04', count: 52 },
  { date: '2025-10-05', count: 60 },
  { date: '2025-10-06', count: 47 },
  { date: '2025-10-07', count: 55 },
];

export const mockSentiment = { positive: 820, neutral: 300, negative: 160 };

export const mockRecentComments = [
  { id: 101, date: '2025-10-05', rating: 5, comment: 'Loved the quick resolution!', user: 'Alice' },
  { id: 102, date: '2025-10-05', rating: 4, comment: 'Good overall, UI could be simpler.', user: 'Bob' },
  { id: 103, date: '2025-10-04', rating: 2, comment: 'Payment failed twice.', user: 'Carol' },
  { id: 104, date: '2025-10-03', rating: 3, comment: 'Okay experience.', user: 'Dan' },
  { id: 105, date: '2025-10-02', rating: 5, comment: 'Fantastic support team!', user: 'Eve' },
];
