export const slugify = (text = '') => {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

export const generateUniqueSlug = async (Model, title, excludeId = null) => {
  const baseSlug = slugify(title) || `item-${Date.now()}`;
  let candidate = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug: candidate };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const exists = await Model.findOne(query).select('_id').lean();
    if (!exists) return candidate;
    candidate = `${baseSlug}-${counter++}`;
  }
};
