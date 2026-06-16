"use client";
import {useState, useCallback} from "react";
import type {PortableTextBlock, SanityImageHotspot, SanityImageCrop} from "@/types/queryTypes";
import TitleField from "@/components/AddNew/TitleField/TitleField";
import PriceField from "@/components/AddNew/PriceField/PriceField";
import ImageUploader from "@/components/AddNew/ImageUploader/ImageUploader";
import DescriptionEditor from "@/components/AddNew/DescriptionEditor/DescriptionEditor";
import ReferenceSelector from "@/components/AddNew/ReferenceSelector/ReferenceSelector";
import ColorSelector from "@/components/AddNew/ColorSelector/ColorSelector";
import styles from "./AddNewForm.module.css";

interface SizeShim {_id: string; name: string; abbreviation: string}
interface ColorShim {_id: string; name: string; color: {hex: string} | null}
interface CategoryShim {_id: string; category: string; description?: string | null}

interface AddNewFormProps {
  sizes: SizeShim[];
  colors: ColorShim[];
  categories: CategoryShim[];
}

const defaultHotspot: SanityImageHotspot = {x: 0.5, y: 0.5, width: 0.8, height: 0.8};
const defaultCrop: SanityImageCrop = {top: 0, bottom: 0, left: 0, right: 0};

const AddNewForm = ({sizes, colors, categories}: AddNewFormProps) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [hotspot, setHotspot] = useState<SanityImageHotspot>(defaultHotspot);
  const [crop, setCrop] = useState<SanityImageCrop>(defaultCrop);
  const [description, setDescription] = useState<PortableTextBlock[]>([]);
  const [sizeId, setSizeId] = useState<string | null>(null);
  const [colorIds, setColorIds] = useState<string[]>([]);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [availableSizes, setAvailableSizes] = useState(sizes);
  const [availableColors, setAvailableColors] = useState(colors);
  const [availableCategories, setAvailableCategories] = useState(categories);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileChange = useCallback((file: File | null) => {
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, []);

  const handleCreateSize = useCallback(async (data: Record<string, string>) => {
    const res = await fetch("/api/sizes/create", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create size");
    const doc = await res.json();
    setAvailableSizes((prev) => [...prev, {_id: doc._id, name: doc.name, abbreviation: doc.abbreviation}]);
    return {_id: doc._id};
  }, []);

  const handleCreateColor = useCallback(async (name: string, hex: string) => {
    const res = await fetch("/api/colors/create", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name, hex}),
    });
    if (!res.ok) throw new Error("Failed to create color");
    const doc = await res.json();
    setAvailableColors((prev) => [...prev, {_id: doc._id, name: doc.name, color: doc.color ? {hex: doc.color.hex} : null}]);
    return {_id: doc._id};
  }, []);

  const handleCreateCategory = useCallback(async (data: Record<string, string>) => {
    const res = await fetch("/api/categories/create", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create category");
    const doc = await res.json();
    setAvailableCategories((prev) => [...prev, {_id: doc._id, category: doc.category, description: doc.description}]);
    return {_id: doc._id};
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!title.trim()) {
      setError("El título es obligatorio");
      return;
    }
    if (price === "" || price < 0) {
      setError("El precio debe ser un valor válido");
      return;
    }

    setLoading(true);

    try {
      let imageAssetId: string | null = null;

      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);
        const uploadRes = await fetch("/api/upload-image", {
          method: "POST",
          body: formData,
        });
        if (!uploadRes.ok) {
          const err = await uploadRes.json();
          throw new Error(err.error || "Error al subir la imagen");
        }
        const uploadData = await uploadRes.json();
        imageAssetId = uploadData.assetId;
      }

      const payload: Record<string, unknown> = {
        title: title.trim(),
        price,
      };

      if (imageAssetId) {
        payload.imageAssetId = imageAssetId;
        payload.imageAlt = title.trim();
        payload.hotspot = hotspot;
        payload.crop = crop;
      }

      if (description.length > 0) payload.description = description;
      if (sizeId) payload.sizeId = sizeId;
      if (colorIds.length > 0) payload.colorIds = colorIds;
      if (categoryIds.length > 0) payload.categoryIds = categoryIds;

      const res = await fetch("/api/products/create", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Error al crear el producto");
      }

      setSuccess(true);
      setTitle("");
      setPrice("");
      setImageFile(null);
      setImagePreview(null);
      setHotspot(defaultHotspot);
      setCrop(defaultCrop);
      setDescription([]);
      setSizeId(null);
      setColorIds([]);
      setCategoryIds([]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <TitleField value={title} onChange={setTitle} />
        <PriceField value={price} onChange={setPrice} />
      </div>

      <ImageUploader
        file={imageFile}
        preview={imagePreview}
        hotspot={hotspot}
        crop={crop}
        onFileChange={handleFileChange}
        onHotspotChange={setHotspot}
        onCropChange={setCrop}
      />

      <DescriptionEditor value={description} onChange={setDescription} />

      <div className={styles.row}>
        <ReferenceSelector
          label="Talla"
          items={availableSizes.map((s) => ({_id: s._id, label: `${s.name} (${s.abbreviation})`}))}
          selectedIds={sizeId ? [sizeId] : []}
          onChange={(ids) => setSizeId(ids[0] || null)}
          placeholder="Seleccionar talla"
          addLabel="Añadir talla"
          onCreate={handleCreateSize}
          createFields={[
            {name: "name", label: "Nombre", placeholder: "Ej: Extra Small"},
            {name: "abbreviation", label: "Abreviatura", placeholder: "Ej: XS"},
          ]}
        />

        <ColorSelector
          items={availableColors}
          selectedIds={colorIds}
          onChange={setColorIds}
          onCreate={handleCreateColor}
        />

        <ReferenceSelector
          label="Categorías"
          items={availableCategories.map((c) => ({_id: c._id, label: c.category}))}
          selectedIds={categoryIds}
          onChange={setCategoryIds}
          multiple
          placeholder="Seleccionar categorías"
          addLabel="Añadir categoría"
          onCreate={handleCreateCategory}
          createFields={[
            {name: "category", label: "Nombre", placeholder: "Ej: Camisetas"},
            {name: "description", label: "Descripción", placeholder: "Descripción opcional"},
          ]}
        />
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>Producto creado correctamente</div>}

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={loading}
      >
        {loading ? "Guardando..." : "Crear producto"}
      </button>
    </form>
  );
};

export default AddNewForm;
