/* KORA catalogue + editorial copy. Shared by every page. */
const IMG = {
            editorial: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
            shirt: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800&auto=format&fit=crop',
            tee: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
            trouser: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
            street: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
            set: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
            overshirt: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
            knit: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?q=80&w=800&auto=format&fit=crop'
        };

        const COLORS = {
            black: { name: 'Deep Black', hex: '#111111' },
            bone: { name: 'Bone', hex: '#F1EEE7' },
            cobalt: { name: 'Cobalt', hex: '#3155D9' },
            butter: { name: 'Butter Yellow', hex: '#F2D56B' },
            grey: { name: 'Soft Grey', hex: '#D9D7D1' },
            tomato: { name: 'Tomato Red', hex: '#E54832' }
        };
        const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

        const PRODUCTS = [
            { id: 'structured-shirt', name: 'THE STRUCTURED SHIRT', price: 3490, category: 'Clothing', collections: ['new'], colors: ['black', 'bone', 'cobalt'], images: [IMG.shirt, IMG.tee], badge: 'BESTSELLER', description: 'A crisp, architectural shirt cut from breathable cotton. Clean shoulders, a slightly extended body, and a collar that holds its shape all day.', fabric: '100% breathable cotton poplin', fit: 'Relaxed, slightly oversized', care: 'Machine wash cold, line dry', details: ['Natural mother-of-pearl buttons', 'Single patch pocket', 'Made in Jaipur, India'] },
            { id: 'wide-leg-trouser', name: 'WIDE LEG TROUSER', price: 4290, category: 'Clothing', collections: ['new'], colors: ['grey', 'black'], images: [IMG.trouser, IMG.street], badge: null, description: 'Fluid wide-leg trousers with a high, comfortable waistband. They move when you move and hold a sharp line when you stop.', fabric: 'Cotton-linen blend', fit: 'High rise, wide leg', care: 'Gentle machine wash', details: ['Hidden hook closure', 'Two side pockets', 'Full length'] },
            { id: 'everyday-set', name: 'THE EVERYDAY SET', price: 5990, category: 'Sets', collections: ['new'], colors: ['black', 'bone', 'cobalt'], images: [IMG.set, IMG.editorial], badge: 'SIGNATURE', description: 'Our most-loved co-ord: a relaxed shirt and matching trouser that work as a set or separately. Relaxed enough for Sunday, sharp enough for Monday.', fabric: '100% breathable cotton', fit: 'Relaxed tailoring', care: 'Machine wash cold', details: ['Sold as a two-piece set', 'Mix and match with the collection', 'Handcrafted in Jaipur'] },
            { id: 'cotton-overshirt', name: 'COTTON OVERSHIRT', price: 3790, category: 'Clothing', collections: ['new'], colors: ['butter', 'bone'], images: [IMG.overshirt, IMG.knit], badge: 'NEW', description: 'A mid-weight layer built for unpredictability. Wear it open over a tee or buttoned as a light jacket.', fabric: 'Brushed cotton twill', fit: 'Regular, layerable', care: 'Machine wash cold', details: ['Corozo buttons', 'Chest patch pocket', 'Reinforced seams'] },
            { id: 'linen-kurta', name: 'THE LINEN KURTA', price: 4290, category: 'Clothing', collections: ['new'], colors: ['bone', 'tomato'], images: [IMG.editorial, IMG.shirt], badge: 'NEW', description: 'A quietly ceremonial kurta in breathable linen. A straight silhouette with a soft drape and side slits for ease.', fabric: '100% European flax linen', fit: 'Straight, easy', care: 'Hand wash or gentle cycle', details: ['Mandarin collar', 'Side slits', 'Natural shell buttons'] },
            { id: 'tailored-waistcoat', name: 'TAILORED WAISTCOAT', price: 5490, category: 'Clothing', collections: ['new'], colors: ['black', 'grey'], images: [IMG.street, IMG.trouser], badge: null, description: 'Structured without being stiff. A waistcoat that adds intention to the simplest tee or shirt.', fabric: 'Cotton blend with a hint of linen', fit: 'Slim, tailored', care: 'Dry clean recommended', details: ['Adjustable back strap', 'Five-button front', 'Fully lined'] },
            { id: 'relaxed-coord', name: 'RELAXED CO-ORD', price: 4990, category: 'Sets', collections: ['new'], colors: ['bone', 'cobalt'], images: [IMG.set, IMG.tee], badge: null, description: 'An easy two-piece for days that turn into nights. Soft, breathable, and deliberately understated.', fabric: 'Cotton-linen blend', fit: 'Relaxed', care: 'Machine wash cold', details: ['Two-piece set', 'Elasticated waist', 'Side pockets'] },
            { id: 'essential-tee', name: 'THE ESSENTIAL TEE', price: 1490, category: 'Essentials', collections: ['new'], colors: ['bone', 'black', 'grey'], images: [IMG.tee, IMG.shirt], badge: 'EVERYDAY', description: 'The tee everything else builds on. Heavyweight cotton with a ribbed neck that stays put.', fabric: '100% organic cotton jersey', fit: 'Regular', care: 'Machine wash cold', details: ['Pre-shrunk fabric', 'Ribbed crew neck', 'Reinforced shoulder seams'] },
            { id: 'utility-jacket', name: 'UTILITY JACKET', price: 5990, category: 'Essentials', collections: ['new'], colors: ['grey', 'black'], images: [IMG.overshirt, IMG.street], badge: null, description: 'A hardworking outer layer with a clean, unfussy silhouette. Built for the in-between seasons.', fabric: 'Cotton canvas', fit: 'Regular, layerable', care: 'Machine wash cold', details: ['Four utility pockets', 'Internal drawcord', 'Metal hardware'] },
            { id: 'pleated-skirt', name: 'PLEATED MIDSKIRT', price: 3490, oldPrice: 4290, category: 'Clothing', collections: ['sale'], colors: ['black', 'butter'], images: [IMG.trouser, IMG.set], badge: 'SALE', description: 'Crisp pleats with an easy midi length. A considered addition to any rotation.', fabric: 'Cotton blend', fit: 'A-line, midi', care: 'Gentle machine wash', details: ['Knife pleats', 'Concealed side zip', 'Midi length'] },
            { id: 'straight-leg-jean', name: 'STRAIGHT LEG JEAN', price: 3990, oldPrice: 4790, category: 'Clothing', collections: ['sale'], colors: ['grey', 'black'], images: [IMG.street, IMG.trouser], badge: 'SALE', description: 'A clean straight leg in a soft, lived-in denim. No distressing, no noise.', fabric: 'Cotton denim', fit: 'Mid rise, straight', care: 'Machine wash cold, inside out', details: ['Classic five-pocket', 'YKK zipper', 'Ankle length'] },
            { id: 'soft-knit-top', name: 'SOFT KNIT TOP', price: 2490, oldPrice: 2990, category: 'Essentials', collections: ['sale'], colors: ['bone', 'tomato'], images: [IMG.knit, IMG.tee], badge: 'SALE', description: 'A fine-gauge knit with a soft hand-feel. The layer you reach for without thinking.', fabric: 'Cotton knit', fit: 'Regular', care: 'Hand wash cold', details: ['Ribbed cuffs and hem', 'Fine gauge', 'Breathable weave'] }
        ];

const INFO = {
            about: {
                label: '[ OUR STORY ]', title: 'CLOTHES FOR REAL LIFE.',
                intro: 'KORA began in 2021 in Jaipur with a simple question: what if everyday clothes were actually made well? No decorations, no loud logos — just good fabric, honest construction, and silhouettes that seem to work everywhere.',
                sections: [
                    ['The idea', 'We noticed a gap between special-occasion Indian wear and the clothes people actually live in. The office, the flight, the Sunday market, the late dinner — one wardrobe should move through all of it with ease.'],
                    ['How we work', 'We design in small batches, work with local makers, and choose natural fabrics that breathe. Fewer styles, better details, less waste. When a piece sells out, we make more only when there is real demand.'],
                    ['What we believe', 'Style should be quiet and confident. A good garment doesn\'t need to announce itself — it simply works, wash after wash, year after year.']
                ],
                stats: [['2021', 'Founded in Jaipur'], ['12', 'Core styles per season'], ['100%', 'Natural fabrics']]
            },
            materials: {
                label: '[ MATERIALS ]', title: 'FABRIC FIRST.',
                intro: 'Everything starts with the material. We choose fibres that breathe, soften with wear, and age honestly — then build the silhouette around them.',
                sections: [
                    ['Cotton', 'We use breathable cotton poplin and jersey, sourced from mills with fair labour practices. Pre-shrunk and tested for everyday washability.'],
                    ['Linen', 'European flax linen, woven for structure without stiffness. It creases naturally — that is part of its character, not a flaw.'],
                    ['Handloom blends', 'Small-batch cotton-linen blends made on handlooms in Rajasthan. Slight variations in texture are a mark of the hand that made them.'],
                    ['Hardware & finishing', 'Corozo and shell buttons, reinforced seams, and hidden closures. The details you notice only after months of wear.']
                ],
                stats: [['4', 'Core fabric families'], ['Small', 'Batch production'], ['Rajasthan', 'Handloom partners']]
            },
            shipping: {
                label: '[ SHIPPING ]', title: 'DELIVERY, MADE SIMPLE.',
                intro: 'We ship across India from our Jaipur studio. Complimentary shipping on all orders above ₹2,000; a flat ₹149 for smaller orders.',
                sections: [
                    ['Timelines', 'Metro cities: 2–4 working days. Other cities: 4–7 working days. Remote locations may take up to 9 working days. Orders placed before 2 PM are processed the same working day.'],
                    ['Tracking', 'A tracking link is emailed to you as soon as your parcel leaves the studio. You can also find your order details under My Account.'],
                    ['Cash on delivery', 'Available across India with a ₹50 handling fee. Please keep exact change ready when the courier arrives.'],
                    ['Delays', 'Weather, festivals, and courier strikes can occasionally slow things down. If your order is delayed by more than 3 days, write to us and we\'ll help.']
                ],
                stats: [['₹2,000+', 'Free shipping'], ['2–7 days', 'Typical delivery'], ['Pan-India', 'We deliver everywhere']]
            },
            returns: {
                label: '[ RETURNS ]', title: '14 DAYS TO DECIDE.',
                intro: 'If a piece isn\'t right, send it back within 14 days of delivery. Unworn, unwashed, with tags attached — no questions asked.',
                sections: [
                    ['How to start a return', 'Write to us at hello@kora.studio with your order number and the item you\'d like to return. We\'ll send a prepaid return label within one working day.'],
                    ['Refunds', 'Refunds are processed to the original payment method within 5–7 working days of the parcel reaching us. Cash on delivery orders are refunded to a bank account you nominate.'],
                    ['Exchanges', 'Want a different size or colour? Mention it in your return request and we\'ll reserve the replacement while your parcel is in transit.'],
                    ['Final sale', 'Pieces marked "Final Sale" in the sale edit can only be exchanged for a different size, subject to availability.']
                ],
                stats: [['14 days', 'Return window'], ['Prepaid', 'Return labels'], ['5–7 days', 'Refund processing']]
            },
            privacy: {
                label: '[ PRIVACY ]', title: 'YOUR DATA, RESPECTED.',
                intro: 'We collect only what we need to fulfil your order: your name, contact details, delivery address, and payment confirmation. We never sell personal information.',
                sections: [
                    ['What we store', 'Order details and contact information, kept on file so you can track orders and request returns. In this demo, your account and cart are stored locally in your browser only.'],
                    ['How we use it', 'To process orders, arrange delivery, and — only if you opt in — send occasional updates about new collections.'],
                    ['Your choices', 'You can ask us to correct or delete your information at any time by writing to hello@kora.studio.']
                ],
                stats: []
            },
            terms: {
                label: '[ TERMS ]', title: 'THE FINE PRINT.',
                intro: 'A few straightforward terms for using this store. By placing an order you agree to the points below.',
                sections: [
                    ['Pricing', 'All prices are in Indian Rupees and include applicable taxes. Shipping is calculated at checkout.'],
                    ['Orders', 'We reserve the right to cancel orders in case of pricing errors or suspected fraud. You\'ll be notified immediately and refunded in full.'],
                    ['Content', 'Product imagery, copy, and brand marks on this site belong to KORA and may not be reused without permission.'],
                    ['Changes', 'We may update these terms as the store evolves. The version posted here always applies.']
                ],
                stats: []
            }
        };

const FAQS = [
            ['What sizes do you offer?', 'Most styles are available in XS to XL. Check the size guide for body measurements. If you\'re between sizes, we usually recommend sizing up for a relaxed fit.'],
            ['How long does delivery take?', 'Metro cities 2–4 working days, other cities 4–7 working days. You\'ll get a tracking link as soon as your parcel ships.'],
            ['Can I return something?', 'Yes — within 14 days of delivery, unworn and unwashed with tags attached. Start a return by emailing hello@kora.studio with your order number.'],
            ['How do I wash linen?', 'Hand wash or a gentle cycle in cold water, and line dry in shade. Linen softens with every wash and its natural creasing is part of the look.'],
            ['Do you ship internationally?', 'Not yet. We currently deliver across India only. Sign up for the newsletter and we\'ll let you know when that changes.'],
            ['Are the products true to colour?', 'We photograph in natural light and keep editing minimal. Screen settings can shift tones slightly — bone and butter yellow in particular.']
        ];
