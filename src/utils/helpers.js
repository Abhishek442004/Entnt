// export function sleep(ms) {
//   return new Promise(resolve => setTimeout(resolve, ms))
// }

// export function getRandomDelay(min = 200, max = 1200) {
//   return Math.floor(Math.random() * (max - min + 1)) + min
// }

// export function shouldSimulateError(errorRate = 0.1) {
//   return Math.random() < errorRate
// }

// export function generateRandomColor() {
//   const colors = [
//     'bg-blue-100 text-blue-800',
//     'bg-green-100 text-green-800',
//     'bg-yellow-100 text-yellow-800',
//     'bg-purple-100 text-purple-800',
//     'bg-pink-100 text-pink-800',
//     'bg-indigo-100 text-indigo-800'
//   ]
//   return colors[Math.floor(Math.random() * colors.length)]
// }

// export function highlightSearchTerm(text, searchTerm) {
//   if (!searchTerm) return text
  
//   const regex = new RegExp(`(${searchTerm})`, 'gi')
//   return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>')
// }

// export function extractMentions(text) {
//   const mentionRegex = /@(\w+)/g
//   const mentions = []
//   let match
  
//   while ((match = mentionRegex.exec(text)) !== null) {
//     mentions.push(match[1])
//   }
  
//   return mentions
// }

// export function formatMentions(text, mentionsList) {
//   if (!mentionsList || mentionsList.length === 0) return text
  
//   let formattedText = text
//   mentionsList.forEach(mention => {
//     const mentionRegex = new RegExp(`@${mention.name}`, 'gi')
//     formattedText = formattedText.replace(
//       mentionRegex,
//       `<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">@${mention.name}</span>`
//     )
//   })
  
//   return formattedText
// }

// export function calculateProgress(current, total) {
//   if (total === 0) return 0
//   return Math.round((current / total) * 100)
// }

// export function groupBy(array, key) {
//   return array.reduce((groups, item) => {
//     const group = item[key]
//     if (!groups[group]) {
//       groups[group] = []
//     }
//     groups[group].push(item)
//     return groups
//   }, {})
// }

// export function sortBy(array, key, direction = 'asc') {
//   return [...array].sort((a, b) => {
//     let aVal = a[key]
//     let bVal = b[key]
    
//     if (typeof aVal === 'string') {
//       aVal = aVal.toLowerCase()
//       bVal = bVal.toLowerCase()
//     }
    
//     if (direction === 'asc') {
//       return aVal > bVal ? 1 : -1
//     } else {
//       return aVal < bVal ? 1 : -1
//     }
//   })
// }

// export function filterArray(array, filters) {
//   return array.filter(item => {
//     return Object.entries(filters).every(([key, value]) => {
//       if (!value || value === '') return true
      
//       if (Array.isArray(value)) {
//         return value.length === 0 || value.includes(item[key])
//       }
      
//       if (typeof item[key] === 'string') {
//         return item[key].toLowerCase().includes(value.toLowerCase())
//       }
      
//       return item[key] === value
//     })
//   })
// }

// export function paginateArray(array, page, pageSize) {
//   const startIndex = (page - 1) * pageSize
//   const endIndex = startIndex + pageSize
  
//   return {
//     data: array.slice(startIndex, endIndex),
//     pagination: {
//       page,
//       pageSize,
//       total: array.length,
//       totalPages: Math.ceil(array.length / pageSize)
//     }
//   }
// }

// export function copyToClipboard(text) {
//   if (navigator.clipboard) {
//     return navigator.clipboard.writeText(text)
//   } else {
//     // Fallback for older browsers
//     const textArea = document.createElement('textarea')
//     textArea.value = text
//     document.body.appendChild(textArea)
//     textArea.focus()
//     textArea.select()
    
//     try {
//       const successful = document.execCommand('copy')
//       document.body.removeChild(textArea)
//       return successful ? Promise.resolve() : Promise.reject()
//     } catch (err) {
//       document.body.removeChild(textArea)
//       return Promise.reject(err)
//     }
//   }
// }

// export function downloadAsJson(data, filename) {
//   const dataStr = JSON.stringify(data, null, 2)
//   const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
  
//   const exportFileDefaultName = filename || 'data.json'
  
//   const linkElement = document.createElement('a')
//   linkElement.setAttribute('href', dataUri)
//   linkElement.setAttribute('download', exportFileDefaultName)
//   linkElement.click()
// }

// export function isValidEmail(email) {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//   return emailRegex.test(email)
// }

// export function isValidUrl(url) {
//   try {
//     new URL(url)
//     return true
//   } catch {
//     return false
//   }
// }

// export function formatFileSize(bytes) {
//   if (bytes === 0) return '0 Bytes'
  
//   const k = 1024
//   const sizes = ['Bytes', 'KB', 'MB', 'GB']
//   const i = Math.floor(Math.log(bytes) / Math.log(k))
  
//   return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
// }




























// src/lib/helpers.js

// Async / Timing
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function getRandomDelay(min = 200, max = 1200) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shouldSimulateError(errorRate = 0.1) {
  return Math.random() < errorRate;
}

// Random color generator
export function generateRandomColor() {
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800',
    'bg-yellow-100 text-yellow-800',
    'bg-purple-100 text-purple-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Array / Pagination helpers
export function calculateProgress(current, total) {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
}

export function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const group = item[key];
    if (!groups[group]) groups[group] = [];
    groups[group].push(item);
    return groups;
  }, {});
}

export function sortBy(array, key, direction = 'asc') {
  return [...array].sort((a, b) => {
    let aVal = a[key];
    let bVal = b[key];
    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }
    if (direction === 'asc') return aVal > bVal ? 1 : -1;
    else return aVal < bVal ? 1 : -1;
  });
}

export function filterArray(array, filters) {
  return array.filter(item => {
    return Object.entries(filters).every(([key, value]) => {
      if (!value || value === '') return true;
      if (Array.isArray(value)) return value.length === 0 || value.includes(item[key]);
      if (typeof item[key] === 'string') return item[key].toLowerCase().includes(value.toLowerCase());
      return item[key] === value;
    });
  });
}

export function paginateArray(array, page, pageSize) {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return {
    data: array.slice(startIndex, endIndex),
    pagination: {
      page,
      pageSize,
      total: array.length,
      totalPages: Math.ceil(array.length / pageSize)
    }
  };
}

// Clipboard / JSON / Validation
export function copyToClipboard(text) {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const textArea = document.createElement('textarea');
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    document.body.removeChild(textArea);
    return Promise.resolve();
  } catch (err) {
    document.body.removeChild(textArea);
    return Promise.reject(err);
  }
}

export function downloadAsJson(data, filename) {
  const dataStr = JSON.stringify(data, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', filename || 'data.json');
  linkElement.click();
}

export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUrl(url) {
  try { new URL(url); return true; } catch { return false; }
}

export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Debounce function
export function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
