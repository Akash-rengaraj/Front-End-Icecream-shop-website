import vanillaImg from '../assets/images/products/vanilla-bean-dream.png';
import chocolateImg from '../assets/images/products/midnight-fudge.png';
import cherryImg from '../assets/images/products/cherry-bliss.png';

export const products = [
    {
        id: 1,
        name: 'Vanilla Bean Dream',
        description: 'Classic vanilla bean ice cream with a golden caramel swirl.',
        price: 4.99,
        image: vanillaImg,
        color: '#ffe5b4',
        bgGradient: 'linear-gradient(135deg, #fff1eb 0%, #ace0f9 100%)', // Soft warm/cool
        accentColor: '#ffa500'
    },
    {
        id: 2,
        name: 'Midnight Fudge',
        description: 'Decadent dark chocolate with fudge chunks and shavings.',
        price: 5.49,
        image: chocolateImg,
        color: '#d4a373',
        bgGradient: 'linear-gradient(135deg, #e6b980 0%, #eacda3 100%)', // Gold/Brown
        accentColor: '#5d4037'
    },
    {
        id: 3,
        name: 'Cherry Bliss',
        description: 'Indulgent cherry ice cream with luscious fruit pieces.',
        price: 5.29,
        image: cherryImg,
        color: '#ffcdb2',
        bgGradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', // Pink
        accentColor: '#ff6b6b'
    }
];
