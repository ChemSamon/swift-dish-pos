import { Category } from '@/types/pos';
import { Button } from '@/components/ui/button';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`
            ${selectedCategory === category 
              ? 'pos-button-primary' 
              : 'border-border hover:border-primary hover:text-primary'
            }
            transition-all duration-200
          `}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};