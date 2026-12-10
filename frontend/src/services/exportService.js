import api from './api';

export const exportService = {
  exportToCsv: async (leads, filenamePrefix = 'leadspark_leads') => {
    const response = await api.post(
      '/export/csv',
      { leads, filename_prefix: filenamePrefix },
      { responseType: 'blob' }
    );

    // Extract filename from response header or default
    const contentDisposition = response.headers['content-disposition'];
    let filename = `${filenamePrefix}.csv`;
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?([^"]+)"?/);
      if (match && match[1]) {
        filename = match[1];
      }
    }

    // Trigger browser file download
    const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return true;
  }
};

export const dashboardService = {
  getAnalytics: async () => {
    const res = await api.get('/dashboard/analytics');
    return res.data;
  }
};

export const historyService = {
  getHistory: async () => {
    const res = await api.get('/history');
    return res.data;
  },

  deleteEntry: async (id) => {
    const res = await api.delete(`/history/${id}`);
    return res.data;
  },

  clearAll: async () => {
    const res = await api.delete('/history');
    return res.data;
  }
};

