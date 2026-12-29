import { Product } from '../types';

/**
 * Cluster types 1 to 11 from the owner's cluster catalog.
 * Density and shape are judged from the catalog photos. Clusters per tray, curl and length are
 * left out on purpose: they are confirmed per order.
 */
interface ClusterType {
  no: number;
  style: [en: string, id: string];
  density: [en: string, id: string];
  shape: [en: string, id: string];
  description: [en: string, id: string];
}

const LIGHT: [string, string] = ['Light', 'Ringan'];
const MEDIUM: [string, string] = ['Medium', 'Sedang'];
const DENSE: [string, string] = ['Dense', 'Padat'];
const DENSEST: [string, string] = ['Densest', 'Paling padat'];

const CLUSTER_TYPES: ClusterType[] = [
  {
    no: 1,
    style: ['Twin Peaks', 'Dua Puncak'],
    density: MEDIUM,
    shape: ['Two peaks at the sides', 'Dua puncak di sisi'],
    description: [
      'Two thick, long spikes stand at the left and right of each cluster, with short fine fibers between them.',
      'Dua helai utama yang tebal dan panjang di sisi kiri dan kanan, dengan helai halus pendek di antaranya.',
    ],
  },
  {
    no: 2,
    style: ['Fine Criss-Cross', 'Silang Halus'],
    density: MEDIUM,
    shape: ['Single center peak', 'Satu puncak di tengah'],
    description: [
      'Fine fibers cross over each other and rise to one tapered tip in the middle of every cluster.',
      'Helai halus yang saling menyilang, dengan satu ujung runcing di tengah setiap cluster.',
    ],
  },
  {
    no: 3,
    style: ['Dense Layered', 'Berlapis Padat'],
    density: DENSE,
    shape: ['Single center peak', 'Satu puncak di tengah'],
    description: [
      'Fine fibers in close layers with a peak in the middle. It has the same outline as Type 2 with a fuller look.',
      'Helai halus yang rapat dan berlapis, dengan puncak di tengah. Bentuknya mirip Tipe 2, tetapi lebih penuh.',
    ],
  },
  {
    no: 4,
    style: ['Curved Fan', 'Kipas Melengkung'],
    density: MEDIUM,
    shape: ['Fan, curving outward', 'Kipas, melengkung ke luar'],
    description: [
      'A fan shape. The outermost clusters sweep to the side, while the clusters in the middle stand straighter.',
      'Bentuk kipas. Cluster paling luar melengkung ke arah samping, sedangkan cluster di tengah lebih tegak.',
    ],
  },
  {
    no: 5,
    style: ['Even Fine', 'Tipis Rata'],
    density: LIGHT,
    shape: ['Even length', 'Rata'],
    description: [
      'Thin, separate fibers of almost the same length, for a light and tidy lash line.',
      'Helai tipis yang berdiri terpisah dengan panjang yang hampir sama, untuk tampilan ringan dan rapi.',
    ],
  },
  {
    no: 6,
    style: ['Uneven Wispy', 'Wispy Tidak Seragam'],
    density: LIGHT,
    shape: ['Mixed lengths', 'Tidak seragam'],
    description: [
      'Thin fibers in mixed lengths, so the tips look irregular rather than cut to one line.',
      'Helai tipis dengan panjang yang bervariasi, sehingga ujungnya tampak tidak seragam.',
    ],
  },
  {
    no: 7,
    style: ['Bold W-Cross', 'Silang W Tebal'],
    density: DENSE,
    shape: ['Crossed', 'Menyilang'],
    description: [
      'Thick fibers cross over each other and form a repeating W pattern.',
      'Helai tebal yang saling menyilang dan membentuk pola huruf W.',
    ],
  },
  {
    no: 8,
    style: ['Wide Fan', 'Kipas Lebar'],
    density: MEDIUM,
    shape: ['Wide fan', 'Kipas lebar'],
    description: [
      'A wide fan. The left and right clusters lean outward, and the center cluster is symmetrical.',
      'Kipas lebar. Cluster kiri dan kanan condong ke luar, sedangkan cluster tengah simetris.',
    ],
  },
  {
    no: 9,
    style: ['Multi-Spike', 'Banyak Puncak'],
    density: DENSE,
    shape: ['Several peaks', 'Beberapa puncak'],
    description: [
      'Thick spikes in the middle and at both edges, with fine fibers in between. The center cluster is longer.',
      'Helai tebal di tengah dan di kedua tepi, diselingi helai halus. Cluster tengah lebih panjang.',
    ],
  },
  {
    no: 10,
    style: ['Full Volume Peak', 'Puncak Volume Penuh'],
    density: DENSEST,
    shape: ['Single center peak', 'Satu puncak di tengah'],
    description: [
      'Very closely packed fibers that taper to one point. This is the fullest look among the 11 types.',
      'Helai sangat rapat yang mengerucut ke satu ujung. Tampilannya paling penuh di antara 11 tipe.',
    ],
  },
  {
    no: 11,
    style: ['Open Fan', 'Kipas Terbuka'],
    density: MEDIUM,
    shape: ['Fan, curving outward', 'Kipas, melengkung ke luar'],
    description: [
      'An open fan of slender fibers. The outer clusters are longer and sweep to the side.',
      'Kipas terbuka dengan helai ramping. Cluster luar lebih panjang dan melengkung ke samping.',
    ],
  },
];

export const CLUSTER_TYPE_PRODUCTS: Product[] = CLUSTER_TYPES.map((type) => {
  const id = `cluster-type-${type.no}`;
  const image = `/assets/cluster/${id}`;
  return {
    id,
    name: `Cluster Lashes Type ${type.no}`,
    nameId: `Bulu Mata Cluster Tipe ${type.no}`,
    code: `Type ${type.no}`,
    codeId: `Tipe ${type.no}`,
    category: 'cluster',
    categoryLabel: 'Cluster Lashes',
    categoryLabelId: 'Bulu Mata Klaster',
    description: type.description[0],
    descriptionId: type.description[1],
    styleProfile: type.style[0],
    styleProfileId: type.style[1],
    density: type.density[0],
    densityId: type.density[1],
    shape: type.shape[0],
    shapeId: type.shape[1],
    imageUrl: `${image}.jpg`,
    galleryImages: [`${image}.jpg`, `${image}-detail.jpg`, `${image}-tray.jpg`],
  };
});
