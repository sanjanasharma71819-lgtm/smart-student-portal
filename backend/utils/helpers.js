const generateCSV = (headers, data, keys) => {
  const csvRows = [];
  
  // 1. Add headers
  csvRows.push(headers.join(','));

  // 2. Add data rows
  for (const row of data) {
    const values = keys.map(key => {
      let value = row[key];
      if (value === undefined || value === null) {
        value = '';
      } else {
        // Escape quotes and wrap in quotes if it contains comma, newline or quotes
        value = String(value).replace(/"/g, '""');
        if (value.includes(',') || value.includes('\n') || value.includes('"')) {
          value = `"${value}"`;
        }
      }
      return value;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
};

const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

module.exports = {
  generateCSV,
  formatDate,
};
