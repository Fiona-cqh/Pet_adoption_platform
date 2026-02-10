const express = require('express');
const cors = require('cors');
require('dotenv').config();
const supabase = require('./db');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- Routes ---

// Get all pets
app.get('/api/pets', async (req, res) => {
    const { data, error } = await supabase
        .from('pets')
        .select('*');

    if (error) {
        return res.status(500).json({ error: error.message });
    }
    res.json(data);
});

// Get pet by ID
app.get('/api/pets/:id', async (req, res) => {
    const { id } = req.params;
    const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        return res.status(404).json({ error: 'Pet not found' });
    }
    res.json(data);
});

// Create adoption application
app.post('/api/adoptions', async (req, res) => {
    const { petId, housing, experience, time, reason, fullName, phone, email, address } = req.body;

    const { data, error } = await supabase
        .from('adoptions')
        .insert([
            {
                pet_id: petId,
                housing,
                experience,
                time_per_day: time,
                reason,
                full_name: fullName,
                phone,
                email,
                address
            }
        ])
        .select();

    if (error) {
        console.error("Error creating adoption:", error);
        return res.status(500).json({ error: error.message });
    }
    res.json({ success: true, data });
});

// Favorites (Simplified)
app.post('/api/favorites', async (req, res) => {
    const { petId } = req.body;
    // Check if exists
    const { data: existing } = await supabase.from('favorites').select('*').eq('pet_id', petId).single();
    if (existing) return res.json(existing);

    const { data, error } = await supabase
        .from('favorites')
        .insert([{ pet_id: petId }])
        .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

app.get('/api/favorites', async (req, res) => {
    const { data, error } = await supabase
        .from('favorites')
        .select('*, pets(*)'); // Join with pets

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
