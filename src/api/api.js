import axios from 'axios';
import { mockMetrics, mockSurveys, mockResponses } from '../data';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'x-api-key': import.meta.env.VITE_API_KEY },
});

const simulate = (data, ms = 400) =>
  new Promise((res) => setTimeout(() => res({ data }), ms));

export const fetchMetrics = async () => {
  try {
    if (import.meta.env.VITE_API_BASE_URL) {
      const res = await api.get('/metrics/overview');
      return res.data;
    }
    return await simulate(mockMetrics);
  } catch (err) {
    return await simulate(mockMetrics);
  }
};

export const fetchSurveys = async () => {
  try {
    if (import.meta.env.VITE_API_BASE_URL) {
      const res = await api.get('/surveys');
      return res.data;
    }
    return await simulate(mockSurveys);
  } catch (err) {
    return await simulate(mockSurveys);
  }
};

export const fetchResponses = async (params = {}) => {
  try {
    if (import.meta.env.VITE_API_BASE_URL) {
      const res = await api.get('/responses', { params });
      return res.data;
    }
    // Basic filtering for mock responses
    let data = mockResponses.slice();
    if (params.survey_id) data = data.filter((r) => r.survey_id == params.survey_id);
    if (params.from) data = data.filter((r) => r.date >= params.from);
    if (params.to) data = data.filter((r) => r.date <= params.to);
    return await simulate(data);
  } catch (err) {
    return await simulate(mockResponses);
  }
};
