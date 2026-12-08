// Facts and contacts of the client — only from veon/client.json (company.contacts, socials, facts C-001, C-003, C-004).
export const phone = { href: "tel:+380672034803", label: "+38 067 203 48 03" };
export const email = "veseli.i.rozumni@gmail.com";

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Place {
  id: string;
  street: string;
  full: string;
  price: string;
  route: string;
}
export const places: Place[] = [
  {
    id: "visit-karmaliuka",
    street: "Кармалюка, 6",
    full: "м. Львів, вул. Кармалюка, 6 (р-н Медінституту)",
    price: "14 800",
    route: maps("Львів, вул. Кармалюка, 6"),
  },
  {
    id: "visit-zamarstynivska",
    street: "Замарстинівська, 170б",
    full: "м. Львів, вул. Замарстинівська, 170б",
    price: "16 800",
    route: maps("Львів, вул. Замарстинівська, 170б"),
  },
];

export const socials = {
  instagram: "https://www.instagram.com/veseli_ta_rozumni/",
  facebook: "https://www.facebook.com/veseli.education/",
  youtube: "https://www.youtube.com/channel/UC4lTQ3dc34J9pBg66QSp9Xg",
};

export type GroupKey = "sonechka" | "smaylyky" | "veselyata" | "rozumnyky";
export interface Group {
  key: GroupKey;
  name: string;
  from: number;
  to: number;
  ages: string;
  text: string;
  photo: { name: string; alt: string };
}
export const groups: Group[] = [
  {
    key: "sonechka", name: "Сонечка", from: 2, to: 3, ages: "2–3 роки",
    text: "Наймолодші: перші кроки в садочку — у малій групі, без поспіху.",
    photo: { name: "kolo", alt: "Вихователька і малюки сидять колом на килимі" },
  },
  {
    key: "smaylyky", name: "Смайлики", from: 3, to: 4, ages: "3–4 роки",
    text: "Половину часу спілкуються англійською — так само, як і всі групи садочка.",
    photo: { name: "ruky-razom", alt: "Діти з вихователькою складають руки разом на килимі" },
  },
  {
    key: "veselyata", name: "Веселята", from: 4, to: 5, ages: "4–5 років",
    text: "Логіка й математика, заняття бойовими мистецтвами двічі на тиждень, багато прогулянок.",
    photo: { name: "ruky-vhoru", alt: "Група дітей піднімає руки разом із вихователькою" },
  },
  {
    key: "rozumnyky", name: "Розумники", from: 5, to: 6, ages: "5–6 років",
    text: "Щоденні заняття з підготовки до школи відповідно до державної програми.",
    photo: { name: "propysy", alt: "Дитячі руки над прописами з цифрами і коробкою олівців" },
  },
];
