// import { clsx } from "clsx";
// import { twMerge } from "tailwind-merge"

// export function cn(...inputs) {
//   return twMerge(clsx(inputs));
// }


// src/lib/utils.js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind merge helper
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ID / Slug generators
export function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

export function generateSlug(text) {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
}

// Date / Time helpers
export function formatRelativeTime(date) {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} days ago`;
}

export function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
}

// Highlight / Mentions
export function highlightSearchTerm(text, searchTerm) {
  if (!searchTerm) return text;
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
}

export function extractMentions(text) {
  const mentionRegex = /@(\w+)/g;
  const mentions = [];
  let match;
  while ((match = mentionRegex.exec(text)) !== null) {
    mentions.push(match[1]);
  }
  return mentions;
}

export function formatMentions(text, mentionsList) {
  if (!mentionsList || mentionsList.length === 0) return text;
  let formattedText = text;
  mentionsList.forEach(mention => {
    const mentionRegex = new RegExp(`@${mention.name}`, 'gi');
    formattedText = formattedText.replace(
      mentionRegex,
      `<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">@${mention.name}</span>`
    );
  });
  return formattedText;
}

