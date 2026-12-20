/**
 * The trip planner's prices and itineraries. Change a number here and the website follows.
 * Prices are before 5% GST and are shown as indicative: the host confirms on WhatsApp.
 */
export const GST = 0.05;
export const MAX_GUESTS = 6;

/* stay per night and car per day, by group size */
export const TIERS = [
  { max: 2, stay: 2500, stayName: "1BHK", car: 4000 },
  { max: 4, stay: 3500, stayName: "2BHK", car: 5000 },
  { max: 6, stay: 5000, stayName: "3BHK", car: 5000 },
];
export const GUIDE_PER_DAY = 1500;

/* per: "guest" = each person, "group" = once, "guestNight" = each person each day.
   day: where it appears in the itinerary (0 = every day). */
export const EXTRAS = [
  { id: "vip", name: "VIP darshan", price: 600, per: "guest", day: 2 },
  { id: "boat", name: "Private boat ride", price: 2000, per: "group", day: 2 },
  { id: "puja", name: "Puja of your choice", price: 2100, per: "group", day: 2 },
  { id: "sarnath", name: "Sarnath half day", price: 1500, per: "group", day: 3 },
  { id: "breakfast", name: "Breakfast", price: 250, per: "guestNight", day: 0 },
];

export const STYLES = [
  { id: "couple", name: "Couple" },
  { id: "family", name: "Family" },
  { id: "friends", name: "Friends or group" },
];

/* The three plans. "extras" are ticked to start with (the guest can untick them).
   "days" has one itinerary for each kind of traveller, one list per day.
   priced: false = the price is quoted on WhatsApp (intercity costs are not fixed yet). */
export const PLANS = [
  { id: "darshan", name: "Kashi Darshan", length: "2 nights", nights: 2, priced: true, extras: [],
    about: "A short darshan trip: Kashi Vishwanath and the evening aarti.",
    days: {
      couple: [["Pickup and check-in", "Ghat walk", "Ganga aarti"], ["Kashi Vishwanath darshan", "Banarasi saree shopping", "Drop to airport or station"]],
      family: [["Pickup and check-in", "Rest at home", "Ganga aarti"], ["Early Kashi Vishwanath darshan", "Sankat Mochan temple", "Drop to airport or station"]],
      friends: [["Pickup and check-in", "Street food trail", "Ganga aarti"], ["Sunrise at the ghats", "Kashi Vishwanath darshan", "Drop to airport or station"]],
    } },
  { id: "complete", name: "Kashi Complete", length: "3 nights", nights: 3, priced: true, extras: ["boat", "puja", "sarnath"],
    about: "The full city at an easy pace, with a boat ride, a puja and Sarnath.",
    days: {
      couple: [["Pickup and check-in", "Ghat walk", "Ganga aarti"], ["Kashi Vishwanath darshan", "Old city lanes"], ["Banarasi saree shopping", "Drop to airport or station"]],
      family: [["Pickup and check-in", "Rest at home", "Ganga aarti"], ["Early Kashi Vishwanath darshan", "Afternoon rest"], ["Sankat Mochan temple", "Drop to airport or station"]],
      friends: [["Pickup and check-in", "Street food trail", "Ganga aarti"], ["Sunrise at the ghats", "Kashi Vishwanath darshan", "Temple circuit"], ["Cafes and markets", "Drop to airport or station"]],
    } },
  { id: "triveni", name: "Triveni Yatra", length: "5 nights", nights: 5, priced: false, extras: ["boat", "puja"],
    about: "Three holy cities: Varanasi, Prayagraj and Ayodhya.",
    days: {
      couple: [["Pickup and check-in in Varanasi", "Ganga aarti"], ["Kashi Vishwanath darshan", "Old city lanes"], ["Drive to Prayagraj", "Triveni Sangam at sunset"], ["Drive to Ayodhya", "Ram Mandir darshan"], ["Slow morning by the Saryu river", "Drop to airport or station"]],
      family: [["Pickup and check-in in Varanasi", "Rest at home"], ["Early Kashi Vishwanath darshan", "Ganga aarti"], ["Drive to Prayagraj", "Sangam snan", "Afternoon rest"], ["Drive to Ayodhya", "Ram Mandir darshan"], ["Hanuman Garhi", "Drop to airport or station"]],
      friends: [["Pickup and check-in in Varanasi", "Street food trail", "Ganga aarti"], ["Sunrise at the ghats", "Kashi Vishwanath darshan"], ["Drive to Prayagraj", "Triveni Sangam"], ["Drive to Ayodhya", "Ram Mandir darshan", "Saryu aarti"], ["Hanuman Garhi", "Drop to airport or station"]],
    } },
];

/* free stops a guest can add to any day */
export const MORE_STOPS = [
  "Kaal Bhairav temple", "Sankat Mochan temple", "Durga Kund temple", "Tulsi Manas temple",
  "BHU campus and New Vishwanath temple", "Assi Ghat evening", "Street food trail",
  "Banarasi saree shopping", "Cafes and markets", "Rest at home",
];
