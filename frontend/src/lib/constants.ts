export const PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad Capital Territory",
  "Azad Jammu & Kashmir",
  "Gilgit-Baltistan",
] as const;

export const CITIES: Record<string, string[]> = {
  Punjab: [
    "Lahore", "Faisalabad", "Rawalpindi", "Multan", "Gujranwala",
    "Sialkot", "Bahawalpur", "Sargodha", "Sahiwal", "Sheikhupura",
    "Gujrat", "Jhelum", "Rahim Yar Khan", "Kasur", "Okara",
  ],
  Sindh: [
    "Karachi", "Hyderabad", "Sukkur", "Larkana", "Nawabshah",
    "Mirpurkhas", "Thatta", "Badin",
  ],
  "Khyber Pakhtunkhwa": [
    "Peshawar", "Abbottabad", "Mardan", "Swat", "Mansehra",
    "Haripur", "Kohat", "Dera Ismail Khan",
  ],
  Balochistan: [
    "Quetta", "Gwadar", "Turbat", "Khuzdar", "Hub",
  ],
  "Islamabad Capital Territory": ["Islamabad"],
  "Azad Jammu & Kashmir": [
    "Muzaffarabad", "Mirpur", "Rawalakot",
  ],
  "Gilgit-Baltistan": [
    "Gilgit", "Skardu", "Hunza",
  ],
};

export const CATEGORY_LABELS: Record<string, string> = {
  men_shalwar_kameez: "Men's Shalwar Kameez",
  men_kurta: "Men's Kurta",
  men_waistcoat: "Men's Waistcoat",
  women_unstitched: "Women's Unstitched",
  women_ready_to_wear: "Women's Ready to Wear",
  women_luxury: "Women's Luxury",
  kids_boys: "Kids - Boys",
  kids_girls: "Kids - Girls",
  accessories: "Accessories",
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  jazzcash: "JazzCash",
  easypaisa: "EasyPaisa",
  bank_transfer: "Bank Transfer",
  cod: "Cash on Delivery",
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const WHATSAPP_NUMBER = "923001234567";
