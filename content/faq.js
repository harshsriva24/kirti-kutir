/**
 * The questions guests actually ask, answered by Harsh.
 *
 * Every answer here was given by the owner. Nothing is invented, and nothing contradicts the
 * Airbnb listings (content/airbnb_specs.json). Where the two ever disagree, the listing wins
 * and the answer below is corrected.
 *
 * HOW THE ANSWERS ARE WRITTEN. The first sentence answers the question completely and carries
 * the number, the distance or the plain yes/no. Everything after it is detail. That is how a
 * person skims, and it is also the sentence a search engine or an AI assistant quotes when
 * somebody asks "how far is Kirti Kutir from the station", so it has to stand on its own.
 *
 * Questions are written the way a guest types them, not as headings.
 */
import { LOCAL, FLAGSHIP, STAYS } from "@/lib/site";

const d = LOCAL.distances_by_road;
const km = (name) => `${d[name].km} km, about ${d[name].minutes} minutes by road`;

export const FAQ_GROUPS = [
  {
    id: "getting-here",
    title: "Getting here",
    items: [
      {
        q: "How far is Kirti Kutir from Banaras Railway Station?",
        a: `Banaras Railway Station is ${km("Banaras Railway Station (BSBS)")}. A reserved auto costs ₹100–150, and Ola and Uber both work here. A car or taxi can drive right up to the building, which is not true of most stays near the ghats.`,
      },
      {
        q: "How do I get here from the airport?",
        a: `Varanasi Airport at Babatpur is ${km("Varanasi Airport (Babatpur)")}, and a cab costs about ₹600–900. Harsh can arrange a pickup at cost with no markup. Message him before you travel.`,
      },
      {
        q: "How far are the ghats and the temple?",
        a: `Assi Ghat is ${km("Assi Ghat")}. Dashashwamedh Ghat, where the evening aarti is held, is ${km("Dashashwamedh Ghat")}, and Shri Kashi Vishwanath Temple is ${km("Shri Kashi Vishwanath Temple")}. Kirti Kutir is in a quiet residential colony, not on the riverfront.`,
      },
      {
        q: "What if my train gets in at two in the morning?",
        a: "The home has a smart lock, so you can let yourself in at any hour. Send Harsh your arrival time and he will share the code before you travel.",
      },
      {
        q: "Is it easy to get an auto or a cab from the colony?",
        a: "Yes. Ola and Uber both work here and a car usually arrives within a few minutes. There is not much passing traffic, so it is better to book one than to wait on the street.",
      },
    ],
  },
  {
    id: "the-house",
    title: "The house",
    items: [
      {
        q: "Do I get the whole home, or do I share it?",
        a: `It depends which stay you book. The ${FLAGSHIP.site_name} is the whole home, yours alone. The other two are rooms within it, so other guests may be staying at the same time. Every bedroom locks and you keep the key.`,
      },
      {
        q: "Does the host live here?",
        a: "No. Harsh does not live on site, but he is on WhatsApp throughout your stay.",
      },
      {
        q: "Can I cook?",
        a: "Yes. The kitchen has a gas cooker, a fridge, a microwave, a kettle, crockery and cooking basics, and it is shared by everyone staying in the home. A shop for vegetables, milk and groceries is under five minutes away on foot.",
      },
      {
        q: "Is there a lift?",
        a: "No. Kirti Kutir is on the second floor and the building has no lift, and you carry your own bags up. Worth knowing if you travel heavy or if anyone in your group finds stairs hard.",
      },
      {
        q: "Is there air conditioning?",
        a: "Yes, in every bedroom, along with ceiling fans.",
      },
      {
        q: "Is there hot water?",
        a: "Yes. There is a geyser in the bathroom. Switch it on and give it a few minutes, which is the normal arrangement in India.",
      },
      {
        q: "What happens during a power cut?",
        a: "An inverter keeps the lights and fans running. The air conditioning does not run on backup.",
      },
      {
        q: "Can I drink the water?",
        a: "Yes, from the purifier in the kitchen. You can drink and refill from it, so there is no need to buy bottled water.",
      },
      {
        q: "Is the wifi good enough to work?",
        a: "Yes, it handles video calls, and there is a dedicated workspace in the home.",
      },
      {
        q: "Are mosquitoes a problem?",
        a: "Rarely. Mosquitoes are not usually a problem here.",
      },
    ],
  },
  {
    id: "staying-here",
    title: "Staying here",
    items: [
      {
        q: "Is it actually quiet?",
        a: "Yes. This is a residential colony away from the ghats and the crowds, and that is the whole point of staying here. Quiet hours are 10pm to 6am.",
      },
      {
        q: "What are the house rules?",
        a: "No pets, no smoking, and no parties or events.",
      },
      {
        q: "Can I cook non-vegetarian food?",
        a: "Yes. There is no restriction on what you cook.",
      },
      {
        q: "Can I bring alcohol?",
        a: "We would rather you did not, though it is not strictly policed.",
      },
      {
        q: "Is it safe to walk back after dark?",
        a: "The colony is quiet and residential, and people are around. Even so, Harsh would rather send a cab than have you walk back late. Message him and he will arrange one.",
      },
      {
        q: "Can I leave my luggage before check-in or after check-out?",
        a: "Usually yes, if the room is not booked that day. Ask Harsh.",
      },
      {
        q: "Can I bring a small child?",
        a: "An extra mattress is available for a small charge. Ask in advance so it is ready.",
      },
      {
        q: "What can Harsh help with?",
        a: "Station and airport pickup at cost, sunrise and aarti boat rides, local guides and day trips. Meals are not provided. The kitchen is yours.",
      },
    ],
  },
  {
    id: "booking",
    title: "Booking",
    items: [
      {
        q: "What ID do I need?",
        a: "Aadhaar or another photo ID for Indian guests, and a passport for guests from overseas. Guests holding a Varanasi local ID cannot book.",
      },
      {
        q: "Can unmarried couples book?",
        a: "Case by case. Message Harsh before you book and he will tell you straight away.",
      },
      {
        q: "What does it cost?",
        a: `The whole ${FLAGSHIP.site_name} is roughly ₹3,000–5,000 a night depending on the dates. Check your dates on Airbnb for the exact price.`,
      },
      {
        q: "Can I book directly instead of through Airbnb?",
        a: "Yes. Message Harsh on WhatsApp. Booking direct is about 10% cheaper than the listing price, and check-in times are more flexible.",
      },
      {
        q: "What is the cancellation policy?",
        a: "It follows the policy shown on each Airbnb listing, so check the one you are booking.",
      },
      {
        q: "When can I check in and check out?",
        a: `${STAYS.map((s) => `${s.site_name}: check-in ${s.check_in}, check-out ${s.check_out}`).join(". ")}.`,
      },
      {
        q: "How many days should I spend in Varanasi?",
        a: "Harsh says four or more. Most guides say two or three, but the city rewards slowing down, and the people who stay longest tend to be the ones who come back.",
      },
    ],
  },
];

/** Everything as one flat list, for the structured data search engines and AI assistants read. */
export const FAQ_FLAT = FAQ_GROUPS.flatMap((g) => g.items);
