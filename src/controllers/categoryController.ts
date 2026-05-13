import { Request, Response } from "express";
import { Category } from "../types/category";

let categories: Category[] = [];

//1. menampilkan list category 
export const getCategories = (req: Request, res: Response) => {
    res.json(categories);
};

//2. menyimpan data category
export const createCategories = (req: Request, res: Response) => {
    const { name } = req.body;

    
    // buat validasi sederrhana jika nama belum diisi
    if (!name ) {
        res.status(500).json({ message: "Nama harus diisi "});
    }


// jika validasi berhasil 
const newCategory : Category = {
    id: Date.now(),
    name: name,
}

//jika sudah disusun, simpan ke array atau database
categories.push(newCategory);

//jika berhasil disimpan 
res.status(200).json({ message: " Data berhasil disimpan", categories: newCategory });
};


//3. menampilkan data category berdasarkan id
export const showCategories = (req: Request, res: Response) => {
    const { id } = req.params;

    const category = categories.find(category => category.id === Number(id));

    if (!category) {
        return res.status(404).json({
            message: "Category tidak ditemukan"
        });
    }

    res.json(category);
};


//4. mengupdate category berdasarkan id
export const updateCategories = (req: Request, res: Response) => {
    const { id } = req.params;
    const { name } = req.body;

    const category = categories.find(category => category.id === Number(id));

    if (!category) {
        return res.status(404).json({
            message: "Category tidak ditemukan"
        });
    }

    category.name = name || category.name;

    res.json({
        message: "Data category berhasil diupdate",
        category: category
    });
};

//5. menghapus category berdasarkan id
export const deleteCategories = (req: Request, res: Response) => {
    const { id } = req.params;

    const initialLength = categories.length;
    categories = categories.filter(category => category.id !== Number(id));

    if (categories.length === initialLength) {
        return res.status(404).json({
            message: "ID tidak ditemukan"
        });
    }

    res.json({
        message: "Data category berhasil dihapus"
    });

};