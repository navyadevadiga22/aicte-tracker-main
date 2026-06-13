import ActivityCategory from '../models/ActivityCategory.js';

export const getAllCategories = async (req, res) => {
  try {
    const categories = await ActivityCategory.findAll({
      attributes: ['id', 'category_name', 'max_points', 'description']
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch categories', error: err.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { category_name, max_points, description } = req.body;
    const category = await ActivityCategory.create({ category_name, max_points, description });
    res.status(201).json({ message: 'Category created', category });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create category', error: err.message });
  }
};

export const deleteCateogry = async (req, res) => {
  try {
    const category = await ActivityCategory.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    await category.destroy();
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete category', error: err.message });
  }
};