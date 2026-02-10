-- Create tables for Pet Adoption Hub

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Pets Table
CREATE TABLE IF NOT EXISTS pets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    breed TEXT,
    age TEXT,
    gender TEXT CHECK (gender IN ('male', 'female')),
    weight TEXT,
    image TEXT,
    distance TEXT,
    status TEXT CHECK (status IN ('new', 'urgent', 'adopted')) DEFAULT 'new',
    tags TEXT[],
    description TEXT,
    location TEXT,
    category TEXT CHECK (category IN ('ALL', 'DOG', 'CAT')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adoptions Table
CREATE TABLE IF NOT EXISTS adoptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pet_id UUID REFERENCES pets(id),
    housing TEXT,
    experience TEXT,
    time_per_day INTEGER, -- time in hours
    reason TEXT,
    full_name TEXT,
    phone TEXT,
    email TEXT,
    address TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorites Table (Simple version, no user auth enforcement for demo)
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pet_id UUID REFERENCES pets(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed Data (Optional - Based on constants.tsx)
INSERT INTO pets (name, breed, age, gender, weight, image, distance, status, tags, description, location, category)
VALUES
('Luna', '金毛寻回犬', '2岁', 'female', '25kg', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvYmyXt_Nj_KgD8xC2wVd-QGUWZ8wdWwLuaLxkf0ZeudqlMStn72pKtbMWHM3IDH-WIsoyNpQzTLnWdhnwslA9jmp4H16sNWJ5sMLOT0k3mtP5ugL3KSVH-13hHTXW8RGsj0mS9tORxLA0FPvH7hsU0iKA9dt9l-9xYyxFqyI8LBqCj7sFA7buP4wa3EUcmFzX8ZDxsFAs18r2y_wH1JudOECcAUC1Q2ygLcmTerQph4jQmV4yXBZsu5g-4X2dMpDnPZ8zTKPvAJU', '1.2 公里', 'new', ARRAY['性格友好', '活泼好动', '对孩子友好'], 'Luna是一个充满阳光的大女孩，正期待着能带她回家的有缘人！她是在当地救助站被发现的。她最喜欢在公园里长时间散步，玩捡球游戏玩到你累了为止。', '上海市 · 徐汇区', 'DOG'),
('Buddy', '国产短毛猫', '1岁', 'male', '4.5kg', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLk97eNK3TJJSyFm1zvk5jtJUehJb92hNNeM6GoE9MNEsW6tyr3jcgBkkJ5OX34cutgE-yDdzPb_JA3aT2wFekT24UhOUdxssjdwCAwZWrA721Qle_SQHVHNf0Qn8G4mtoWTVSWqFWRGPxN9mvc197dvgns853923ZthJT6vsE4WxS6j5ewE1Yl_cjzUFPMgsju7waynmcLRkBxy5uyZNDLN3-CkK213JGJpFFZzzlhYR3_erpyakXQMthOaw_rUXb7UMxsuNj7yQ', '0.8 公里', 'new', ARRAY['乖巧', '粘人'], 'Buddy是非常温柔的猫咪，喜欢待在人身边。', '上海市 · 静安区', 'CAT'),
('Max', '比格犬', '3岁', 'male', '12kg', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop', '2.5 公里', 'new', ARRAY['聪明', '警觉'], 'Max很有活力，虽然图片看起来像只酷酷的猫，但他其实有一颗狗狗的心。', '上海市 · 浦东新区', 'DOG'),
('Misty', '布偶猫', '6个月', 'female', '3.2kg', 'https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1935&auto=format&fit=crop', '1.5 公里', 'urgent', ARRAY['安静', '优雅', '高颜值'], 'Misty是一只优雅的布偶猫，瞳孔像蓝宝石一样。', '上海市 · 黄浦区', 'CAT');
