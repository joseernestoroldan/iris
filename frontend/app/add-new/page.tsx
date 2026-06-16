import {getAllSizes, getAllColors, getAllCategories} from "@/client";
import AddNewForm from "@/components/AddNew/AddNewForm/AddNewForm";

type SizeShim = {_id: string; name: string; abbreviation: string};
type ColorShim = {_id: string; name: string; color: {hex: string} | null};
type CategoryShim = {_id: string; category: string; description?: string | null};

const AddNewPage = async () => {
  const [sizesRes, colorsRes, categoriesRes] = await Promise.all([
    getAllSizes(),
    getAllColors(),
    getAllCategories(),
  ]);

  const sizes: SizeShim[] = (sizesRes.data || []).map(s => ({
    _id: s._id, name: s.name, abbreviation: s.abbreviation,
  }));
  const colors: ColorShim[] = (colorsRes.data || []).map(c => ({
    _id: c._id, name: c.name,
    color: c.color ? {hex: c.color.hex} : null,
  }));
  const categories: CategoryShim[] = (categoriesRes.data || []).map(c => ({
    _id: c._id, category: c.category, description: c.description,
  }));

  return (
    <AddNewForm
      sizes={sizes}
      colors={colors}
      categories={categories}
    />
  );
};

export default AddNewPage;
