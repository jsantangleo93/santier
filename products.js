/* The catalogue. Edit this file to change what the shop shows.
   price: null shows "Price on request". Put a number (e.g. 180) to show a price.
   sizes and colours are placeholders until Santier confirms them. */
const SIZES = ["S", "M", "L", "XL"];
const ONE_SIZE = ["One size"];

/* Shop categories. Each piece's "type" is one of these keys. */
const TYPES = { jackets: "Jackets", capes: "Capes", tops: "Tops and knits" };

const INSTAGRAM = "https://www.instagram.com/santier_santier";

const PRODUCTS = [
  {
    id: "printed-velvet-jacket", name: "Printed velvet jacket", type: "jackets", feature: true,
    colours: ["Marigold"], price: null, sizes: SIZES,
    images: [
      { src: "images/marigold-side.jpg", alt: "The marigold jacket from the side on a West Village street", pos: "50% 45%" },
      { src: "images/marigold.jpg", alt: "Marigold velvet jacket with pink, red and blue flowers and a cream fleecy lining, worn against a green brick wall", pos: "50% 40%" }
    ],
    text: "Your cold-weather statement piece. Printed velvet outside, plush and fur-lined inside, with cuffs you can turn back to show it off.",
    wear: "City streets, or a crisp morning walk."
  },
  {
    id: "beaded-cape-black", name: "Beaded cape", type: "capes",
    colours: ["Black"], price: null, sizes: ONE_SIZE,
    images: [
      { src: "images/cape-black.jpg", alt: "Black beaded cape with long fringe worn over a fur jacket", pos: "50% 30%" },
      { src: "images/cape-satin.jpg", w: 720, alt: "The black beaded cape worn over a dark satin blouse", pos: "50% 40%" }
    ],
    text: "Hand-beaded, with fringe that moves when you do. It takes any look from simple to unforgettable.",
    wear: "Over a jacket, over a plain sweater, or on its own for an evening out."
  },
  {
    id: "leopard-pullover", name: "Leopard pullover", type: "tops",
    colours: ["Rust"], price: null, sizes: SIZES,
    images: [{ src: "images/leopard.jpg", alt: "Fine-knit rust leopard print pullover worn with jeans and sunglasses", pos: "50% 40%" }],
    text: "Not your average spots. A fine cashmere blend, made in Italy.",
    wear: "On its own, or stacked under a vest or a Santier velvet jacket."
  },
  {
    id: "butterfly-suzani", name: "Butterfly Suzani jacket", type: "jackets",
    colours: ["Rust", "Emerald", "Mustard", "Camel"], price: null, sizes: SIZES,
    images: [{ src: "images/butterflies.jpg", w: 720, alt: "Four velvet jackets embroidered with butterflies, one open to show an orange striped lining", pos: "50% 50%" }],
    text: "Big embroidered butterflies on velvet, with a striped lining that is just as loud. Colorful, artistic, unexpected.",
    wear: "Open, so people see the stripes."
  },
  {
    id: "paisley-bolero", name: "Paisley bolero", type: "tops",
    colours: ["Multi"], price: null, sizes: SIZES,
    images: [{ src: "images/bolero.jpg", alt: "Paisley bolero with flared sleeves tied at the front, worn with black trousers", pos: "50% 35%" }],
    text: "One bolero, two completely different vibes. Flared sleeves, a tie front and a print that does the talking.",
    wear: "Tied up for a boho moment, or layered over sleek black."
  },
  {
    id: "quilted-velvet-jacket", name: "Reversible velvet jacket", type: "jackets",
    colours: ["Emerald", "Apricot", "Coral", "Magenta"], price: null, sizes: SIZES,
    images: [
      { src: "images/velvet-green.jpg", alt: "Emerald quilted velvet jacket with printed cuffs turned back, worn with jeans", pos: "50% 40%" },
      { src: "images/velvet-rack.jpg", w: 720, alt: "A rail of quilted velvet jackets from apricot through coral to magenta", pos: "50% 60%" }
    ],
    text: "Quilted velvet in deep, rich jewel tones. Turn it inside out and you have a second jacket.",
    wear: "Velvet side out, cuffs rolled to show the print. Then swap."
  },
  {
    id: "knit-neck-warmer", name: "Knit neck warmer", type: "tops",
    colours: ["Olive"], price: null, sizes: ONE_SIZE,
    images: [{ src: "images/neckwarmer.jpg", alt: "Olive ribbed knit neck warmer with one sleeve, worn over a camel coat", pos: "50% 45%" }],
    text: "The perfect finishing touch. All the comfort of a big scarf, with nothing to wrap or lose.",
    wear: "Over a coat you already love."
  },
  {
    id: "beaded-cape-silver", name: "Beaded cape", type: "capes", feature: true,
    colours: ["Silver"], price: null, sizes: ONE_SIZE,
    images: [
      { src: "images/cape-silver.jpg", w: 720, alt: "Silver beaded cape with a high neck and long fringe, worn with black trousers", pos: "50% 42%" },
      { src: "images/capes-street.jpg", alt: "Two women wearing black and silver beaded capes with denim on a New York street", pos: "50% 40%" }
    ],
    text: "Hand-beaded silver scallops and a curtain of fringe. A little drama, a lot of style.",
    wear: "With denim. It goes from drinks at the bar to the party."
  },
  {
    id: "cropped-suzani", name: "Cropped Suzani jacket", type: "jackets",
    colours: ["Cranberry"], price: null, sizes: SIZES,
    images: [{ src: "images/cranberry.jpg", alt: "Cranberry Suzani jacket with a cream lining, worn at a restaurant table under string lights", pos: "60% 50%" }],
    text: "A little statement, a lot of personality. Cropped and fully lined, with an unexpected pop of color.",
    wear: "Over a black turtleneck. Let it make the outfit."
  },
  {
    id: "embroidered-suzani", name: "Embroidered Suzani jacket", type: "jackets",
    colours: ["Navy"], price: null, sizes: SIZES,
    images: [{ src: "images/florence.jpg", wide: true, alt: "Navy embroidered Suzani jacket worn with a denim skirt in a Florence doorway", pos: "53% 50%", zoom: 1.35 }],
    text: "Vibrant embroidery with a one-of-a-kind character. A conversation starter, wherever you land.",
    wear: "From cobblestones to a long outdoor lunch."
  }
];
