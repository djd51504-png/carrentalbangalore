import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/CallButton";
import Seo from "@/components/Seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const faqs = [
  {
    question: "How do I book a self-drive car in Bangalore?",
    answer: "Choose a car, enter your pickup and return details in Check Availability, then follow the booking steps to confirm directly on WhatsApp. You can also call Car Rental Bengaluru at +91 94482 77091 to ask about a booking.",
  },
  {
    question: "Which areas in Bengaluru have car pickup?",
    answer: "Pickup areas include Hebbal, Thanisandra, KR Puram, Bellandur, Bommanahalli, Kengeri, Chikabanavara and Kadugodi. The pickup area for a particular car can be checked on its listing or confirmed with us.",
  },
  {
    question: "What documents do I need to rent a car?",
    answer: "Bring your original Aadhaar card and original driving licence for pickup.",
  },
  {
    question: "What is the security deposit?",
    answer: "Choose either a refundable ₹10,000 security deposit or leave a two-wheeler with its original registration certificate (RC). The deposit is returned after the car is inspected, subject to any damage, fines or pending payments.",
  },
  {
    question: "How many kilometres are included?",
    answer: "The standard allowance is 300 km per rental day. Extra kilometres are charged at ₹10 per km; a car may have its own displayed limit or rate, so check that car’s details before booking.",
  },
  {
    question: "Is there a minimum rental duration?",
    answer: "Weekday pickups require at least 1 day (24 hours). Weekend pickups require at least 2 days (48 hours). The exact dates and times are checked during booking.",
  },
  {
    question: "How much does a self-drive rental cost?",
    answer: "Rates depend on the car and rental length. See the current car listings and pricing page for the available daily and longer-duration rates, or contact us for a quote. Rentals over 35 days require a WhatsApp price enquiry.",
  },
  {
    question: "Can I book for a week or a month?",
    answer: "Yes. Longer bookings are available, and the per-day rate depends on the selected car and rental duration. Check the pricing page or ask us for the current quote for your dates.",
  },
  {
    question: "Are fuel, tolls and parking included in the rental?",
    answer: "Customers are responsible for fuel, tolls, parking and traffic fines during the rental. The fuel must be returned at the same level as at pickup.",
  },
  {
    question: "Can I drive the rental car outside Bengaluru?",
    answer: "Confirm your intended route and the selected car’s permitted travel area with us before booking. Availability and terms can depend on the vehicle.",
  },
  {
    question: "How can I ask about availability or pricing?",
    answer: "Call or WhatsApp +91 94482 77091 with your preferred car, pickup area, dates and times. We will confirm availability and the applicable price.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrentalbangalore.lovable.app/" },
    { "@type": "ListItem", position: 2, name: "Bangalore Car Rental FAQs", item: "https://carrentalbangalore.lovable.app/faq" },
  ],
};

const FAQ = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Bangalore Car Rental FAQs | Self-Drive Booking, Areas & Terms"
      description="Answers about self-drive car rental in Bangalore: booking, pickup areas, documents, deposit, kilometres, rental duration and pricing from Car Rental Bengaluru."
      path="/faq"
      jsonLd={[faqSchema, breadcrumbSchema]}
    />
    <Header />
    <main className="pt-24 md:pt-28 pb-16 md:pb-24">
      <div className="container max-w-4xl">
        <header className="text-center mb-10 md:mb-14">
          <p className="text-sm font-semibold text-gold uppercase mb-2">Car Rental Bengaluru</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bangalore Car Rental FAQs
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Booking, pickup areas, documents and rental terms for self-drive cars in Bengaluru.
          </p>
        </header>

        <section aria-label="Frequently asked questions" className="border-t border-border">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mt-12 border-t border-border pt-8 text-center">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-2">
            Need help with a booking?
          </h2>
          <p className="text-muted-foreground mb-5">
            Ask us to confirm the car, pickup area, dates and price.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button asChild className="gap-2">
              <a href={buildWhatsAppLink("Hi, I have a question about self-drive car rental in Bengaluru.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp +91 94482 77091
              </a>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <a href="tel:+919448277091">
                <Phone className="h-4 w-4" /> Call us
              </a>
            </Button>
          </div>
        </section>
      </div>
    </main>
    <Footer />
    <WhatsAppButton />
    <CallButton />
  </div>
);

export default FAQ;