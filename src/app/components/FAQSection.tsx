import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "What types of cases do you handle?",
    answer: "We handle a wide range of legal matters including criminal defense, family law, corporate law, civil litigation, real estate, and employment law. Our experienced team is equipped to provide comprehensive legal services across multiple practice areas.",
  },
  {
    question: "How much do your legal services cost?",
    answer: "Our fees vary depending on the complexity and nature of your case. We offer transparent pricing and will provide a detailed fee structure during your initial consultation. We also offer flexible payment plans for qualifying clients.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we offer a free initial consultation to discuss your legal matter and determine how we can best assist you. This allows us to understand your situation and provide you with clear guidance on the next steps.",
  },
  {
    question: "How long does a typical case take?",
    answer: "The duration of a case varies significantly depending on its complexity, the legal issues involved, and court schedules. During your consultation, we can provide a realistic timeline based on the specifics of your situation.",
  },
  {
    question: "What should I bring to my first consultation?",
    answer: "Please bring any relevant documents related to your case, including contracts, correspondence, court documents, and a list of questions you'd like to discuss. The more information you provide, the better we can assess your situation.",
  },
  {
    question: "Can you handle cases outside of your local area?",
    answer: "Yes, we have the capability to handle cases in multiple jurisdictions. Our attorneys are licensed in several states and have established networks that allow us to effectively represent clients nationwide.",
  },
];

export function FAQSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d4d4d] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Find answers to common questions about our legal services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 rounded-lg px-6 bg-gray-50 hover:bg-gray-100 transition"
            >
              <AccordionTrigger className="text-left hover:no-underline py-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-[#d4f200] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Plus className="w-4 h-4 text-[#0d4d4d]" />
                  </div>
                  <span className="font-semibold text-[#0d4d4d]">
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pl-10 pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
