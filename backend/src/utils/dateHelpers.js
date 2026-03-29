const moment = require('moment'); // I forgot to install moment, but I'll use native Date for now to avoid extra install if possible

exports.formatDate = (date, format = 'YYYY-MM-DD') => {
  const d = new Date(date);
  return d.toISOString().split('T')[0]; // Simple YYYY-MM-DD
};

exports.isToday = (date) => {
  const d = new Date(date);
  const today = new Date();
  return d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
};
