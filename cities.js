// The places Mawaqit can compute times for.
//
// Each entry carries the coordinates and the IANA time zone, so daylight saving is
// the browser's job and never a table we maintain. The default method is the one the
// local authority uses where that is known; a visitor can change it.

export const CITIES = [
  // Egypt
  { id: "cairo", name: "Cairo", nameAr: "القاهرة", country: "Egypt", countryAr: "مصر", lat: 30.0444, lng: 31.2357, tz: "Africa/Cairo", method: "egypt" },
  { id: "alexandria", name: "Alexandria", nameAr: "الإسكندرية", country: "Egypt", countryAr: "مصر", lat: 31.2001, lng: 29.9187, tz: "Africa/Cairo", method: "egypt" },
  { id: "giza", name: "Giza", nameAr: "الجيزة", country: "Egypt", countryAr: "مصر", lat: 30.0131, lng: 31.2089, tz: "Africa/Cairo", method: "egypt" },
  { id: "mansoura", name: "Mansoura", nameAr: "المنصورة", country: "Egypt", countryAr: "مصر", lat: 31.0409, lng: 31.3785, tz: "Africa/Cairo", method: "egypt" },
  { id: "tanta", name: "Tanta", nameAr: "طنطا", country: "Egypt", countryAr: "مصر", lat: 30.7865, lng: 31.0004, tz: "Africa/Cairo", method: "egypt" },
  { id: "zagazig", name: "Zagazig", nameAr: "الزقازيق", country: "Egypt", countryAr: "مصر", lat: 30.5877, lng: 31.5020, tz: "Africa/Cairo", method: "egypt" },
  { id: "damanhur", name: "Damanhur", nameAr: "دمنهور", country: "Egypt", countryAr: "مصر", lat: 31.0341, lng: 30.4682, tz: "Africa/Cairo", method: "egypt" },
  { id: "kafr-elsheikh", name: "Kafr El Sheikh", nameAr: "كفر الشيخ", country: "Egypt", countryAr: "مصر", lat: 31.1107, lng: 30.9388, tz: "Africa/Cairo", method: "egypt" },
  { id: "damietta", name: "Damietta", nameAr: "دمياط", country: "Egypt", countryAr: "مصر", lat: 31.4165, lng: 31.8133, tz: "Africa/Cairo", method: "egypt" },
  { id: "port-said", name: "Port Said", nameAr: "بورسعيد", country: "Egypt", countryAr: "مصر", lat: 31.2653, lng: 32.3019, tz: "Africa/Cairo", method: "egypt" },
  { id: "ismailia", name: "Ismailia", nameAr: "الإسماعيلية", country: "Egypt", countryAr: "مصر", lat: 30.5965, lng: 32.2715, tz: "Africa/Cairo", method: "egypt" },
  { id: "suez", name: "Suez", nameAr: "السويس", country: "Egypt", countryAr: "مصر", lat: 29.9668, lng: 32.5498, tz: "Africa/Cairo", method: "egypt" },
  { id: "fayoum", name: "Fayoum", nameAr: "الفيوم", country: "Egypt", countryAr: "مصر", lat: 29.3084, lng: 30.8428, tz: "Africa/Cairo", method: "egypt" },
  { id: "beni-suef", name: "Beni Suef", nameAr: "بني سويف", country: "Egypt", countryAr: "مصر", lat: 29.0661, lng: 31.0994, tz: "Africa/Cairo", method: "egypt" },
  { id: "minya", name: "Minya", nameAr: "المنيا", country: "Egypt", countryAr: "مصر", lat: 28.1099, lng: 30.7503, tz: "Africa/Cairo", method: "egypt" },
  { id: "asyut", name: "Asyut", nameAr: "أسيوط", country: "Egypt", countryAr: "مصر", lat: 27.1809, lng: 31.1837, tz: "Africa/Cairo", method: "egypt" },
  { id: "sohag", name: "Sohag", nameAr: "سوهاج", country: "Egypt", countryAr: "مصر", lat: 26.5591, lng: 31.6957, tz: "Africa/Cairo", method: "egypt" },
  { id: "qena", name: "Qena", nameAr: "قنا", country: "Egypt", countryAr: "مصر", lat: 26.1551, lng: 32.7160, tz: "Africa/Cairo", method: "egypt" },
  { id: "luxor", name: "Luxor", nameAr: "الأقصر", country: "Egypt", countryAr: "مصر", lat: 25.6872, lng: 32.6396, tz: "Africa/Cairo", method: "egypt" },
  { id: "aswan", name: "Aswan", nameAr: "أسوان", country: "Egypt", countryAr: "مصر", lat: 24.0889, lng: 32.8998, tz: "Africa/Cairo", method: "egypt" },
  { id: "hurghada", name: "Hurghada", nameAr: "الغردقة", country: "Egypt", countryAr: "مصر", lat: 27.2579, lng: 33.8116, tz: "Africa/Cairo", method: "egypt" },
  { id: "sharm-elsheikh", name: "Sharm El Sheikh", nameAr: "شرم الشيخ", country: "Egypt", countryAr: "مصر", lat: 27.9158, lng: 34.3300, tz: "Africa/Cairo", method: "egypt" },
  { id: "marsa-matrouh", name: "Marsa Matrouh", nameAr: "مرسى مطروح", country: "Egypt", countryAr: "مصر", lat: 31.3543, lng: 27.2373, tz: "Africa/Cairo", method: "egypt" },

  // The Gulf and the Levant
  { id: "makkah", name: "Makkah", nameAr: "مكة المكرمة", country: "Saudi Arabia", countryAr: "السعودية", lat: 21.4225, lng: 39.8262, tz: "Asia/Riyadh", method: "ummalqura" },
  { id: "madinah", name: "Madinah", nameAr: "المدينة المنورة", country: "Saudi Arabia", countryAr: "السعودية", lat: 24.4672, lng: 39.6111, tz: "Asia/Riyadh", method: "ummalqura" },
  { id: "riyadh", name: "Riyadh", nameAr: "الرياض", country: "Saudi Arabia", countryAr: "السعودية", lat: 24.7136, lng: 46.6753, tz: "Asia/Riyadh", method: "ummalqura" },
  { id: "jeddah", name: "Jeddah", nameAr: "جدة", country: "Saudi Arabia", countryAr: "السعودية", lat: 21.4858, lng: 39.1925, tz: "Asia/Riyadh", method: "ummalqura" },
  { id: "dammam", name: "Dammam", nameAr: "الدمام", country: "Saudi Arabia", countryAr: "السعودية", lat: 26.4207, lng: 50.0888, tz: "Asia/Riyadh", method: "ummalqura" },
  { id: "dubai", name: "Dubai", nameAr: "دبي", country: "United Arab Emirates", countryAr: "الإمارات", lat: 25.2048, lng: 55.2708, tz: "Asia/Dubai", method: "dubai" },
  { id: "abu-dhabi", name: "Abu Dhabi", nameAr: "أبوظبي", country: "United Arab Emirates", countryAr: "الإمارات", lat: 24.4539, lng: 54.3773, tz: "Asia/Dubai", method: "dubai" },
  { id: "doha", name: "Doha", nameAr: "الدوحة", country: "Qatar", countryAr: "قطر", lat: 25.2854, lng: 51.5310, tz: "Asia/Qatar", method: "ummalqura" },
  { id: "kuwait-city", name: "Kuwait City", nameAr: "الكويت", country: "Kuwait", countryAr: "الكويت", lat: 29.3759, lng: 47.9774, tz: "Asia/Kuwait", method: "mwl" },
  { id: "manama", name: "Manama", nameAr: "المنامة", country: "Bahrain", countryAr: "البحرين", lat: 26.2285, lng: 50.5860, tz: "Asia/Bahrain", method: "ummalqura" },
  { id: "muscat", name: "Muscat", nameAr: "مسقط", country: "Oman", countryAr: "عمان", lat: 23.5880, lng: 58.3829, tz: "Asia/Muscat", method: "mwl" },
  { id: "amman", name: "Amman", nameAr: "عمّان", country: "Jordan", countryAr: "الأردن", lat: 31.9539, lng: 35.9106, tz: "Asia/Amman", method: "mwl" },
  { id: "jerusalem", name: "Jerusalem", nameAr: "القدس", country: "Palestine", countryAr: "فلسطين", lat: 31.7683, lng: 35.2137, tz: "Asia/Jerusalem", method: "mwl" },
  { id: "gaza", name: "Gaza", nameAr: "غزة", country: "Palestine", countryAr: "فلسطين", lat: 31.5017, lng: 34.4668, tz: "Asia/Gaza", method: "mwl" },
  { id: "beirut", name: "Beirut", nameAr: "بيروت", country: "Lebanon", countryAr: "لبنان", lat: 33.8938, lng: 35.5018, tz: "Asia/Beirut", method: "mwl" },
  { id: "damascus", name: "Damascus", nameAr: "دمشق", country: "Syria", countryAr: "سوريا", lat: 33.5138, lng: 36.2765, tz: "Asia/Damascus", method: "mwl" },
  { id: "baghdad", name: "Baghdad", nameAr: "بغداد", country: "Iraq", countryAr: "العراق", lat: 33.3152, lng: 44.3661, tz: "Asia/Baghdad", method: "mwl" },
  { id: "sanaa", name: "Sanaa", nameAr: "صنعاء", country: "Yemen", countryAr: "اليمن", lat: 15.3694, lng: 44.1910, tz: "Asia/Aden", method: "mwl" },
  { id: "khartoum", name: "Khartoum", nameAr: "الخرطوم", country: "Sudan", countryAr: "السودان", lat: 15.5007, lng: 32.5599, tz: "Africa/Khartoum", method: "mwl" },
  { id: "istanbul", name: "Istanbul", nameAr: "إسطنبول", country: "Türkiye", countryAr: "تركيا", lat: 41.0082, lng: 28.9784, tz: "Europe/Istanbul", method: "turkey" },
  { id: "ankara", name: "Ankara", nameAr: "أنقرة", country: "Türkiye", countryAr: "تركيا", lat: 39.9334, lng: 32.8597, tz: "Europe/Istanbul", method: "turkey" },

  // North Africa
  { id: "tripoli", name: "Tripoli", nameAr: "طرابلس", country: "Libya", countryAr: "ليبيا", lat: 32.8872, lng: 13.1913, tz: "Africa/Tripoli", method: "mwl" },
  { id: "tunis", name: "Tunis", nameAr: "تونس", country: "Tunisia", countryAr: "تونس", lat: 36.8065, lng: 10.1815, tz: "Africa/Tunis", method: "mwl" },
  { id: "algiers", name: "Algiers", nameAr: "الجزائر", country: "Algeria", countryAr: "الجزائر", lat: 36.7538, lng: 3.0588, tz: "Africa/Algiers", method: "mwl" },
  { id: "casablanca", name: "Casablanca", nameAr: "الدار البيضاء", country: "Morocco", countryAr: "المغرب", lat: 33.5731, lng: -7.5898, tz: "Africa/Casablanca", method: "mwl" },
  { id: "rabat", name: "Rabat", nameAr: "الرباط", country: "Morocco", countryAr: "المغرب", lat: 34.0209, lng: -6.8416, tz: "Africa/Casablanca", method: "mwl" },

  // Elsewhere
  { id: "london", name: "London", nameAr: "لندن", country: "United Kingdom", countryAr: "بريطانيا", lat: 51.5074, lng: -0.1278, tz: "Europe/London", method: "mwl" },
  { id: "paris", name: "Paris", nameAr: "باريس", country: "France", countryAr: "فرنسا", lat: 48.8566, lng: 2.3522, tz: "Europe/Paris", method: "mwl" },
  { id: "berlin", name: "Berlin", nameAr: "برلين", country: "Germany", countryAr: "ألمانيا", lat: 52.5200, lng: 13.4050, tz: "Europe/Berlin", method: "mwl" },
  { id: "amsterdam", name: "Amsterdam", nameAr: "أمستردام", country: "Netherlands", countryAr: "هولندا", lat: 52.3676, lng: 4.9041, tz: "Europe/Amsterdam", method: "mwl" },
  { id: "stockholm", name: "Stockholm", nameAr: "ستوكهولم", country: "Sweden", countryAr: "السويد", lat: 59.3293, lng: 18.0686, tz: "Europe/Stockholm", method: "mwl" },
  { id: "new-york", name: "New York", nameAr: "نيويورك", country: "United States", countryAr: "أمريكا", lat: 40.7128, lng: -74.0060, tz: "America/New_York", method: "isna" },
  { id: "chicago", name: "Chicago", nameAr: "شيكاغو", country: "United States", countryAr: "أمريكا", lat: 41.8781, lng: -87.6298, tz: "America/Chicago", method: "isna" },
  { id: "detroit", name: "Detroit", nameAr: "ديترويت", country: "United States", countryAr: "أمريكا", lat: 42.3314, lng: -83.0458, tz: "America/Detroit", method: "isna" },
  { id: "los-angeles", name: "Los Angeles", nameAr: "لوس أنجلوس", country: "United States", countryAr: "أمريكا", lat: 34.0522, lng: -118.2437, tz: "America/Los_Angeles", method: "isna" },
  { id: "toronto", name: "Toronto", nameAr: "تورونتو", country: "Canada", countryAr: "كندا", lat: 43.6532, lng: -79.3832, tz: "America/Toronto", method: "isna" },
  { id: "karachi", name: "Karachi", nameAr: "كراتشي", country: "Pakistan", countryAr: "باكستان", lat: 24.8607, lng: 67.0011, tz: "Asia/Karachi", method: "karachi" },
  { id: "lahore", name: "Lahore", nameAr: "لاهور", country: "Pakistan", countryAr: "باكستان", lat: 31.5204, lng: 74.3587, tz: "Asia/Karachi", method: "karachi" },
  { id: "islamabad", name: "Islamabad", nameAr: "إسلام آباد", country: "Pakistan", countryAr: "باكستان", lat: 33.6844, lng: 73.0479, tz: "Asia/Karachi", method: "karachi" },
  { id: "dhaka", name: "Dhaka", nameAr: "دكا", country: "Bangladesh", countryAr: "بنغلاديش", lat: 23.8103, lng: 90.4125, tz: "Asia/Dhaka", method: "karachi" },
  { id: "delhi", name: "Delhi", nameAr: "دلهي", country: "India", countryAr: "الهند", lat: 28.6139, lng: 77.2090, tz: "Asia/Kolkata", method: "mwl" },
  { id: "mumbai", name: "Mumbai", nameAr: "مومباي", country: "India", countryAr: "الهند", lat: 19.0760, lng: 72.8777, tz: "Asia/Kolkata", method: "mwl" },
  { id: "hyderabad", name: "Hyderabad", nameAr: "حيدر آباد", country: "India", countryAr: "الهند", lat: 17.3850, lng: 78.4867, tz: "Asia/Kolkata", method: "mwl" },
  { id: "kuala-lumpur", name: "Kuala Lumpur", nameAr: "كوالالمبور", country: "Malaysia", countryAr: "ماليزيا", lat: 3.1390, lng: 101.6869, tz: "Asia/Kuala_Lumpur", method: "mwl" },
  { id: "jakarta", name: "Jakarta", nameAr: "جاكرتا", country: "Indonesia", countryAr: "إندونيسيا", lat: -6.2088, lng: 106.8456, tz: "Asia/Jakarta", method: "mwl" },
  { id: "singapore", name: "Singapore", nameAr: "سنغافورة", country: "Singapore", countryAr: "سنغافورة", lat: 1.3521, lng: 103.8198, tz: "Asia/Singapore", method: "mwl" },
  { id: "lagos", name: "Lagos", nameAr: "لاغوس", country: "Nigeria", countryAr: "نيجيريا", lat: 6.5244, lng: 3.3792, tz: "Africa/Lagos", method: "mwl" },
  { id: "nairobi", name: "Nairobi", nameAr: "نيروبي", country: "Kenya", countryAr: "كينيا", lat: -1.2921, lng: 36.8219, tz: "Africa/Nairobi", method: "mwl" },
  { id: "johannesburg", name: "Johannesburg", nameAr: "جوهانسبرغ", country: "South Africa", countryAr: "جنوب أفريقيا", lat: -26.2041, lng: 28.0473, tz: "Africa/Johannesburg", method: "mwl" },
  { id: "sydney", name: "Sydney", nameAr: "سيدني", country: "Australia", countryAr: "أستراليا", lat: -33.8688, lng: 151.2093, tz: "Australia/Sydney", method: "mwl" },
  { id: "melbourne", name: "Melbourne", nameAr: "ملبورن", country: "Australia", countryAr: "أستراليا", lat: -37.8136, lng: 144.9631, tz: "Australia/Melbourne", method: "mwl" },
];

/** The city with this id, or null. */
export function cityById(id) {
  return CITIES.find((city) => city.id === id) || null;
}

/** The city nearest a coordinate, with its distance in kilometres. */
export function nearestCity(latitude, longitude) {
  let best = null;
  for (const city of CITIES) {
    const dLat = (city.lat - latitude) * Math.PI / 180;
    const dLng = (city.lng - longitude) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2
      + Math.cos(latitude * Math.PI / 180) * Math.cos(city.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    const km = 2 * 6371.0088 * Math.asin(Math.min(1, Math.sqrt(a)));
    if (!best || km < best.km) {
      best = { city, km };
    }
  }
  return best;
}
