export function validateNotice(data) {

  if (!data.title || typeof data.title !== 'string' || data.title.trim() === '') {
    return 'Title is required and cannot be empty.';
  }
  if (data.title.trim().length > 150) {
    return 'Title must be 150 characters or less.';
  }


  if (!data.body || typeof data.body !== 'string' || data.body.trim() === '') {
    return 'Body is required and cannot be empty.';
  }


  const validCategories = ['Exam', 'Event', 'General'];
  if (!data.category || !validCategories.includes(data.category)) {
    return 'Category is required and must be one of Exam, Event, or General.';
  }


  const validPriorities = ['Normal', 'Urgent'];
  if (!data.priority || !validPriorities.includes(data.priority)) {
    return 'Priority is required and must be one of Normal or Urgent.';
  }


  if (!data.publishDate) {
    return 'Publish date is required.';
  }
  const dateObj = new Date(data.publishDate);
  if (isNaN(dateObj.getTime())) {
    return 'Publish date must be a valid date.';
  }


  if (data.imageUrl !== undefined && data.imageUrl !== null && typeof data.imageUrl !== 'string') {
    return 'Image URL must be a string.';
  }

  return null;
}
