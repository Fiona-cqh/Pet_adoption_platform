
import { Pet, Message, PetCategory } from './types';

export const PETS: Pet[] = [
  {
    id: '1',
    name: 'Luna',
    breed: '金毛寻回犬',
    age: '2岁',
    gender: 'female',
    weight: '25kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvYmyXt_Nj_KgD8xC2wVd-QGUWZ8wdWwLuaLxkf0ZeudqlMStn72pKtbMWHM3IDH-WIsoyNpQzTLnWdhnwslA9jmp4H16sNWJ5sMLOT0k3mtP5ugL3KSVH-13hHTXW8RGsj0mS9tORxLA0FPvH7hsU0iKA9dt9l-9xYyxFqyI8LBqCj7sFA7buP4wa3EUcmFzX8ZDxsFAs18r2y_wH1JudOECcAUC1Q2ygLcmTerQph4jQmV4yXBZsu5g-4X2dMpDnPZ8zTKPvAJU',
    distance: '1.2 公里',
    status: 'new',
    tags: ['性格友好', '活泼好动', '对孩子友好'],
    description: 'Luna是一个充满阳光的大女孩，正期待着能带她回家的有缘人！她是在当地救助站被发现的。她最喜欢在公园里长时间散步，玩捡球游戏玩到你累了为止。',
    location: '上海市 · 徐汇区',
    category: PetCategory.DOG
  },
  {
    id: '2',
    name: 'Buddy',
    breed: '国产短毛猫',
    age: '1岁',
    gender: 'male',
    weight: '4.5kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLk97eNK3TJJSyFm1zvk5jtJUehJb92hNNeM6GoE9MNEsW6tyr3jcgBkkJ5OX34cutgE-yDdzPb_JA3aT2wFekT24UhOUdxssjdwCAwZWrA721Qle_SQHVHNf0Qn8G4mtoWTVSWqFWRGPxN9mvc197dvgns853923ZthJT6vsE4WxS6j5ewE1Yl_cjzUFPMgsju7waynmcLRkBxy5uyZNDLN3-CkK213JGJpFFZzzlhYR3_erpyakXQMthOaw_rUXb7UMxsuNj7yQ',
    distance: '0.8 公里',
    tags: ['乖巧', '粘人'],
    description: 'Buddy是非常温柔的猫咪，喜欢待在人身边。',
    location: '上海市 · 静安区',
    category: PetCategory.CAT
  },
  {
    id: '3',
    name: 'Max',
    breed: '比格犬',
    age: '3岁',
    gender: 'male',
    weight: '12kg',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop', // Updated to a cat to match screenshot appearance
    distance: '2.5 公里',
    tags: ['聪明', '警觉'],
    description: 'Max很有活力，虽然图片看起来像只酷酷的猫，但他其实有一颗狗狗的心。',
    location: '上海市 · 浦东新区',
    category: PetCategory.DOG
  },
  {
    id: '4',
    name: 'Misty',
    breed: '布偶猫',
    age: '6个月',
    gender: 'female',
    weight: '3.2kg',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1935&auto=format&fit=crop', // Replaced rabbit with a cat
    distance: '1.5 公里',
    status: 'urgent',
    tags: ['安静', '优雅', '高颜值'],
    description: 'Misty是一只优雅的布偶猫，瞳孔像蓝宝石一样。',
    location: '上海市 · 黄浦区',
    category: PetCategory.CAT
  }
];

export const CONVERSATIONS: Message[] = [
  {
    id: 'c1',
    senderName: '阳光救助站',
    avatar: 'https://picsum.photos/id/237/100/100',
    lastMessage: '巴迪：巴迪现在可以约见面吗？',
    time: '2分钟前',
    status: 'consulting',
    unread: true,
    active: '活跃 · 等待回复'
  },
  {
    id: 'c2',
    senderName: '王女士 (救助人)',
    avatar: 'https://picsum.photos/id/1025/100/100',
    lastMessage: '露娜：它和其他猫咪相处得很好！',
    time: '上午 11:30',
    active: '活跃 · 1小时前'
  },
  {
    id: 'c3',
    senderName: '萌宠之友',
    avatar: 'https://picsum.photos/id/1062/100/100',
    lastMessage: '小雪：您的领养申请已通过审核！',
    time: '昨天',
    status: 'success',
    active: '昨天'
  },
  {
    id: 'c4',
    senderName: '城市收容所',
    avatar: 'https://picsum.photos/id/1074/100/100',
    lastMessage: '米斯蒂：感谢您的关注。米斯蒂已被领养。',
    time: '10月24日',
    status: 'adopted',
    active: '已关闭 · 3天前'
  }
];
