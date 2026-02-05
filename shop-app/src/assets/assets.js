import logo from "../assets/ak_logo.png";
import heroImage from "../assets/heroImage.jpg";
import image1_1 from "../assets/image_1_1.webp";
import image1_2 from "../assets/image_1_2.webp";
import image1_3 from "../assets/image_1_3.webp";
import image2_1 from "../assets/image_2_1.webp";
import image2_2 from "../assets/image_2_2.webp";
import image3_1 from "../assets/image_3_1.webp";
import image3_2 from "../assets/image_3_2.webp";
import image4 from "../assets/image_4.webp";
import image5_1 from "../assets/image_5_1.webp";
import image5_2 from "../assets/image_5_2.webp";
import image5_3 from "../assets/image_5_3.webp";
import image6_1 from "../assets/image_6_1.webp";
import image6_2 from "../assets/image_6_2.webp";
import image7_1 from "../assets/image_7_1.webp";
import image7_2 from "../assets/image_7_2.webp";
import image8_1 from "../assets/image_8_1.webp";
import image8_2 from "../assets/image_8_2.webp";
import image8_3 from "../assets/image_8_3.webp";
import image9_1 from "../assets/image_9_1.webp";
import image9_2 from "../assets/image_9_2.webp";
import image10_1 from "../assets/image_10_1.webp";
import image10_2 from "../assets/image_10_2.webp";
import image10_3 from "../assets/image_10_3.webp";
import image11_1 from "../assets/image_11_1.webp";
import image11_2 from "../assets/image_11_2.webp";
import image12_1 from "../assets/image_12_1.webp";
import image12_2 from "../assets/image_12_2.webp";
import image12_3 from "../assets/image_12_3.webp";
import image13 from "../assets/image_13.webp";
import image14_1 from "../assets/image_14_1.webp";
import image14_2 from "../assets/image_14_2.webp";
import image15_1 from "../assets/image_15_1.webp";
import image15_2 from "../assets/image_15_2.webp";
import image16_1 from "../assets/image_16_1.webp";
import image16_2 from "../assets/image_16_2.webp";
import image17_1 from "../assets/image_17_1.webp";
import image17_2 from "../assets/image_17_2.webp";
import image18_1 from "../assets/image_18_1.webp";
import image18_2 from "../assets/image_18_2.webp";
import image18_3 from "../assets/image_18_3.webp";
import image19_1 from "../assets/image_19_1.webp";
import image19_2 from "../assets/image_19_2.webp";
import image20_1 from "../assets/image_20_1.webp";
import image20_2 from "../assets/image_20_2.webp";
import image21_1 from "../assets/image_21_1.webp";
import image21_2 from "../assets/image_21_2.webp";
import image22_1 from "../assets/image_22_1.webp";
import image22_2 from "../assets/image_22_2.webp";
import image23_1 from "../assets/image_23_1.webp";
import image23_2 from "../assets/image_23_2.webp";
import image24_1 from "../assets/image_24_1.webp";
import image24_2 from "../assets/image_24_2.webp";
import image25_1 from "../assets/image_25_1.webp";
import image25_2 from "../assets/image_25_2.webp";
import image25_3 from "../assets/image_25_3.webp";
import image26_1 from "../assets/image_26_1.webp";
import image26_2 from "../assets/image_26_2.webp";
import image27_1 from "../assets/image_27_1.webp";
import image27_2 from "../assets/image_27_2.webp";
import image28_1 from "../assets/image_28_1.webp";
import image28_2 from "../assets/image_28_2.webp";
import image28_3 from "../assets/image_28_3.webp";
import image29_1 from "../assets/image_29_1.webp";
import image29_2 from "../assets/image_29_2.webp";
import image30_1 from "../assets/image_30_1.webp";
import image30_2 from "../assets/image_30_2.webp";
import image31_3 from "../assets/image_31_3.webp";
import image31_1 from "../assets/image_31_1.webp";
import image31_2 from "../assets/image_31_2.webp";
import image32_1 from "../assets/image_32_1.webp";
import image32_2 from "../assets/image_32_2.webp";
import image33_1 from "../assets/image_33_1.webp";
import image33_2 from "../assets/image_33_2.webp";
import image33_3 from "../assets/image_33_3.webp";
import image34 from "../assets/image_34.webp";
import image35_1 from "../assets/image_35_1.webp";
import image35_2 from "../assets/image_35_2.webp";
import image35_3 from "../assets/image_35_3.webp";
import image36_1 from "../assets/image_36_1.webp";
import image36_2 from "../assets/image_36_2.webp";
import image36_3 from "../assets/image_36_3.webp";
import image37 from "../assets/image_37.webp";
import image38_1 from "../assets/image_38_1.webp";
import image38_2 from "../assets/image_38_2.webp";
import image39_1 from "../assets/image_39_1.webp";
import image39_2 from "../assets/image_39_2.webp";
import image40_1 from "../assets/image_40_1.webp";
import image40_2 from "../assets/image_40_2.webp";
import stripe from "../assets/stripe-4.svg";
import paystack from "../assets/paystack-2.svg";
import about_us from "../assets/about_us.jpg";

export const assets = {
  logo,
  heroImage,
  image1_1,
  stripe,
  paystack,
  about_us,
};

export const products = [
  {
    _id: "1",
    name: "Men Collar Neck Cotton T-shirt",
    description:
      "A lightweight black T-shirt, fitting and perfect for all body shapes",
    price: 12000,
    image: [image1_1, image1_2, image1_3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12345142342,
    bestseller: false,
  },
  {
    _id: "2",
    name: "Men Collar Neck Cotton T-shirt",
    description: "Grey T-shirt, fitting and perfect for all body shapes",
    price: 12500,
    image: [image2_1, image2_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "3",
    name: "Men Round-Neck Cotton Polo",
    description: "Navy-blue Polo, fitting and perfect for all body shapes",
    price: 10000,
    image: [image3_1, image3_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "4",
    name: "Men Round-Neck Cotton Polo",
    description:
      "A lightweight Grey Polo, fitting and perfect for all body shapes",
    price: 10500,
    image: [image4],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "5",
    name: "Men Collar Neck Cotton T-shirt",
    description: "White T-shirt, fitting and perfect for all body shapes",
    price: 12700,
    image: [image5_1, image5_2, image5_3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "6",
    name: "Men Collar Neck Cotton T-shirt",
    description: "A black T-shirt, fitting and perfect for all body shapes",
    price: 12500,
    image: [image6_1, image6_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "7",
    name: "Men Collar Neck Cotton T-shirt",
    description:
      "A lightweight green T-shirt, fitting and perfect for all body shapes",
    price: 12500,
    image: [image7_1, image7_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "8",
    name: "Men Round Neck Cotton T-shirt",
    description:
      "A lightweight white & black T-shirt, fitting and perfect for all body shapes",
    price: 13500,
    image: [image8_1, image8_2, image8_3],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "9",
    name: "Men Round Neck Cotton T-shirt",
    description: "Brown Top. fitting and perfect for all body shapes",
    price: 14500,
    image: [image9_1, image9_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "10",
    name: "Female Brown V-neck Top",
    description:
      "A lightweight Brown Top. Fitting and perfect for all body shapes",
    price: 12900,
    image: [image10_1, image10_2, image10_3],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "11",
    name: "Pink Top for Women.",
    description: "Pink T-shirt, fitting and perfect for all body shapes",
    price: 12900,
    image: [image11_1, image11_2],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "12",
    name: "Women White Shirt",
    description:
      "A lightweight white shirt, fitting and perfect for all body shapes",
    price: 15000,
    image: [image12_1, image12_2, image12_3],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "13",
    name: "Female Cotton Shirt",
    description:
      "A lightweight Navy-blue shirt, fitting and perfect for all body shapes",
    price: 10900,
    image: [image13],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "14",
    name: "Female Singlet",
    description:
      "A lightweight singlet. Body hug and aswell perfect for underwear",
    price: 9000,
    image: [image14_1, image14_2],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "15",
    name: "Women Long Sleeve Cotton Shirt",
    description:
      "A lightweight green shirt, fitting and perfect for all body shapes",
    price: 12500,
    image: [image15_1, image15_2],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "16",
    name: "Women Round Neck Cotton T-shirt",
    description:
      "A golden strip white T-shirt, fitting and perfect for all body shapes",
    price: 12900,
    image: [image16_1, image16_2],
    category: "Women",
    subCategory: "Short",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "17",
    name: "Women Collar Neck Cotton Shirt",
    description:
      "A lightweight Ash shirt, fitting and perfect for all body shapes",
    price: 12900,
    image: [image17_1, image17_2],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "18",
    name: "Women Vintage Shirt",
    description: "A lightweight shirt, fitting and perfect for all body shapes",
    price: 12900,
    image: [image18_1, image18_2, image18_3],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "19",
    name: "Women Vintage Shirt",
    description:
      "A lightweight Vintage shirt, fitting and perfect for all body shapes",
    price: 12500,
    image: [image19_1, image19_2],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "20",
    name: "Kids Complete Flowered Clothes",
    description:
      "A top and a skirt for a female child. Fitting and perfect for all body shapes",
    price: 12900,
    image: [image20_1, image20_2],
    category: "Kids",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "21",
    name: "Female Complete Flowered Clothes",
    description:
      "A flowered white top and a blue jean skirt. Beautiful and a perfect fit for children",
    price: 12900,
    image: [image21_1, image21_2],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "22",
    name: "Unisex Sweat Shirt",
    description:
      "A green and white collar sweat shirt. Perfect for outing and freezing weather",
    price: 12900,
    image: [image22_1, image22_2],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "23",
    name: "Kids Round Neck Cotton Top and Short",
    description:
      "A lightweight white top and short. Fitting and perfect for all body shapes",
    price: 13300,
    image: [image23_1, image23_2],
    category: "Kids",
    subCategory: "Short",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "24",
    name: "Kids Collar Neck Cotton T-shirt and Short",
    description:
      "A lightweight T-shirt and a short. Fitting and perfect for all body shapes",
    price: 14000,
    image: [image24_1, image24_2],
    category: "Kids",
    subCategory: "Short",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "25",
    name: "Men's Loose Fit Joggers",
    description:
      "A grey joggers, loose but fitting and perfect for all body shapes",
    price: 15000,
    image: [image25_1, image25_2, image25_3],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "26",
    name: "Men Side pocket Fit Pant",
    description: "A lightweight fit pant, fitting and perfect for slim shapes",
    price: 12000,
    image: [image26_1, image26_2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "27",
    name: "Men's Loose Fit Joggers",
    description: "A black fit joggers, fitting and perfect for slim shapes",
    price: 11500,
    image: [image27_1, image27_2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "28",
    name: "Men's Grey Fitted Joggers",
    description:
      "A light grey fitted joggers, fitting and perfect for all shapes",
    price: 10000,
    image: [image28_1, image28_2, image28_3],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "29",
    name: "Men's Loose Fitted Joggers",
    description:
      "A white joggers, loose but fitting and perfect for all body shapes",
    price: 15000,
    image: [image29_1, image29_2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "30",
    name: "Men's Chinos Grey Pant",
    description: "A grey chinos pant, fitted and perfect for all body shapes",
    price: 12000,
    image: [image30_1, image30_2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "31",
    name: "Men's Slim-Fitted Black Pant",
    description:
      "A lightweight black pant, fitting and perfect for all body shapes",
    price: 14000,
    image: [image31_1, image31_2, image31_3],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "32",
    name: "Men's Slim-Fitted Grey Pant",
    description:
      "A lightweight grey pant, fitting and perfect for all body shapes",
    price: 14000,
    image: [image32_1, image32_2],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "33",
    name: "Men's Blue Jean and Pant",
    description: "Blue jean for men. Fitting and perfect for all body shapes",
    price: 13500,
    image: [image33_1, image33_2, image33_3],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "34",
    name: "Women's Long Printed Skirt",
    description:
      "A lightweight blue skirt, loose and perfect for all body shapes",
    price: 12000,
    image: [image34],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "35",
    name: "Women's Knee Length Cotton Skirt",
    description: "A Dark blue skirt, fitting and perfect for all body shapes",
    price: 12000,
    image: [image35_1, image35_2, image35_3],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "36",
    name: "Women's Navy Blue Pant",
    description:
      "A lightweight navy blue pant, fitting and perfect for all body shapes",
    price: 12900,
    image: [image36_1, image36_2, image36_3],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: false,
  },
  {
    _id: "37",
    name: "Women's Vintage Skirt",
    description:
      "A lightweight vintage skirt for women, fitting and perfect for all body shapes",
    price: 15000,
    image: [image37],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "38",
    name: "Women's Loose Flowered Pant",
    description:
      "A lightweight flowered pant, fitting and perfect for all body shapes",
    price: 13900,
    image: [image38_1, image38_2],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "39",
    name: "Women's Pocket Fitted Pant",
    description: "A pcket fitted pant, fitting and perfect for all body shapes",
    price: 12500,
    image: [image39_1, image39_2],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
  {
    _id: "40",
    name: "Women's Fitted Ash Jeans",
    description:
      "Ash fitted and beatiful Jeans. Body hug, stretches, fitted and perfect for slim shapes",
    price: 12900,
    image: [image40_1, image40_2],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    date: 12343234,
    bestseller: true,
  },
];
