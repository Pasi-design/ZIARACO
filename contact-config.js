// ZIARACO CONTACT SETTINGS — edit the three numbers below.
// International format: digits only, no +, spaces or leading local zero.
const CONTACT_CONFIG = Object.freeze({
  ORDER_WHATSAPP: "94770000000", // Product orders
  CHAT_WHATSAPP:  "94770000000", // Floating chat, footer and Contact Us
  CALL_NUMBER:    "94770000000"  // Call Us button
});
function waLink(message, number = CONTACT_CONFIG.CHAT_WHATSAPP) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}
function orderMessage(p, size, color, qty, page) {
  const money = n => "LKR " + n.toLocaleString("en-LK");
  return ["Hello ZIARACO! I'd like to place an order.", "", "Product: " + p.name,
    "Size: " + size, "Colour: " + color, "Quantity: " + qty,
    "Unit price: " + money(p.price), "Total: " + money(p.price * qty),
    "Product link: " + page, "", "Please confirm availability and delivery charges. Thank you!"].join("\n");
}
