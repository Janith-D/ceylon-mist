export interface TeaGrade {
  id: number;
  name: string;
  code: string;
  type: "Black Tea" | "Green Tea" | "White Tea" | "Oolong Tea";
  image: string;
  description: string;
  liquor: string;
}

export const TEA_GRADES: TeaGrade[] = [
  {
    id: 1,
    name: "Silver Tips",
    code: "Ceylon White Tea",
    type: "White Tea",
    image: "/tea/1.png",
    description:
      "The finest buds of a special cultivar which turn velvety-silver when dried. Extremely rare, and usually handpicked before sunrise, they offer the gentlest fragrant brew.",
    liquor: "Pale Gold & Delicate",
  },
  {
    id: 2,
    name: "Orange Pekoe (OP)",
    code: "Whole Leaf Black",
    type: "Black Tea",
    image: "/tea/2.png",
    description:
      "Contrary to popular belief, Orange Pekoe refers to a leaf size and not a flavour. Orange Pekoe tea has a strong scent and a smooth flavour with a sweet finish.",
    liquor: "Bright Amber Copper",
  },
  {
    id: 3,
    name: "Broken Orange Pekoe (BOP)",
    code: "Classic Highland Cut",
    type: "Black Tea",
    image: "/tea/3.png",
    description:
      "A well twisted semi-leaf tea, generally from the low country. It has a uniquely delicate and malt-like taste with an aftertaste that resembles caramel.",
    liquor: "Rich Mahogany Red",
  },
  {
    id: 4,
    name: "Flowery Broken Orange Pekoe",
    code: "FBOP",
    type: "Black Tea",
    image: "/tea/4.png",
    description:
      "Similar to Broken Orange Pekoe but bigger in size. It is a coarser, semi-leaf tea with a small portion of tips that produce a mild yet flavourful brew.",
    liquor: "Warm Russet Amber",
  },
  {
    id: 5,
    name: "BOP Fannings (BOPF)",
    code: "Quick-Brewing Leaf",
    type: "Black Tea",
    image: "/tea/5.png",
    description:
      "A popular leaf size and the main broken grade.This tea infuses faster than whole-leaf varieties, giving way to a liquor that strikes the right balance between taste and strength",
    liquor: "Deep Glowing Copper",
  },
  {
    id: 6,
    name: "Pekoe",
    code: "Curled Whole Leaf",
    type: "Black Tea",
    image: "/tea/6.png",
    description:
      "Pekoe refers to tea made from the just-unfurling buds of the tea bush. Pure pekoes are tightly rolled into a near spherical shape and need extreme care when manufacturing.",
    liquor: "Clear Golden Amber",
  },
  {
    id: 7,
    name: "Golden Tips",
    code: "Rare Reserve",
    type: "White Tea",
    image: "/tea/7.png",
    description:
      "Ultra-rare young tea buds gently oxidized to a burnished gold hue. Revered by connoisseurs for its velvety texture and lingering apricot finish.",
    liquor: "Luminous Honey Gold",
  },
  {
    id: 8,
    name: "Gunpowder Green",
    code: "Rolled Green Pellets",
    type: "Green Tea",
    image: "/tea/8.png",
    description:
      "Dating back to the 1800s, each fresh green leaf is tightly rolled into small pellets that unfurl in hot water to release crisp, smoky-sweet freshness.",
    liquor: "Crisp Jade Gold",
  },
  {
    id: 9,
    name: "Highland Sencha",
    code: "Steamed Green Tea",
    type: "Green Tea",
    image: "/tea/9.png",
    description:
      "Lightly steamed highland leaves that lock in vibrant chlorophyll, fresh cut-grass aromatics, and a clean, antioxidant-rich finish.",
    liquor: "Bright Meadow Green",
  },
  {
    id: 10,
    name: "Ceylon Oolong",
    code: "Semi-Oxidized Leaf",
    type: "Oolong Tea",
    image: "/tea/10.png",
    description:
      "Crafted between green and black tea, this artisanal highland oolong delivers orchid-like fragrance with a silky, rounded mouthfeel.",
    liquor: "Silky Golden Topaz",
  },
  {
    id: 11,
    name: "Dust No. 1",
    code: "Strongest Infusion",
    type: "Black Tea",
    image: "/tea/11.png",
    description:
      "The finest sifted tea particles from orthodox rolling—delivering immediate, robust body and deep color favored for authentic Sri Lankan milk tea.",
    liquor: "Deep Espresso Amber",
  },
  {
    id: 12,
    name: "Flowery Pekoe (FP)",
    code: "Twisted Tip Leaf",
    type: "Black Tea",
    image: "/tea/12.png",
    description:
      "Delicately twisted whole leaves harvested at high elevation in Nuwara Eliya, offering a champagne-bright cup with refined floral notes.",
    liquor: "Champagne Amber",
  },
];
