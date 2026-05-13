import { Request, Response } from "express";
import { Event } from "./../types/event";

let events: Event[] = [];


//1. menampilkan data event 
export const getEvents= (req: Request, res: Response) => {
    res.json(events);
};



//2. menyimpan data event 
export const createEvent= (req: Request, res: Response) => {
    const { name, date, location, description } = req.body;

    // buat validasi sederrhana jika nama belum diisi
    if (!name || !date || !location) {
        res.status(500).json({ message: "Nama, Date dan location harus diisi "});
    }


// jika validasi berhasil 
const newEvent : Event = {
    id: Date.now(),
    name: name,
    date: date,
    location : location,
    description: description,

}

//jika sudah disusun, simpan ke array atau database
events.push(newEvent);

//jika berhasil disimpan 
res.status(200).json({ message: " Data berhasil disimpan", event: newEvent });
};


//3. menampilkan data event berdasarkan id
export const showEvent= (req: Request, res: Response) => {
    const { id } = req.params;

    const event = events.find(event => event.id === Number(id));

    if (!event) {
        return res.status(404).json({ message: "Event tidak ditemukan" });
    }

    res.json(event);
};


//4. mengupdate event berdasarkan id
export const updateEvent= (req: Request, res: Response) => {
    const { name, date, location, description } = req.body;
    const { id } = req.params;
    const event = events.find(event => event.id === Number(id));

    if (!event) {
        return res.status(404).json({ message: "Event tidak ditemukan" });
    }

    event.name = name || event.name;
    event.date = date || event.date;
    event.location = location || event.location;
    event.description = description || event.description;

    res.json({
        message: "Data event berhasil diupdate",
        event: event
    });
};


//5. menghapus event berdasarkan id 
export const deleteEvent= (req: Request, res: Response) => {
    const { id } = req.params;

    const initialLength = events.length;
    events = events.filter(event => event.id !== Number(id));

    if (events.length === initialLength) {
        return res.status(404).json({ message: "ID tidak ditemukan" });
    }

    res.json({ message: "Data event berhasil dihapus" });
};
