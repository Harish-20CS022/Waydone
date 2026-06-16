import { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What is WayDone's AI Agent Generator?",
      answer:
        "WayDone's AI Agent Generator helps businesses create AI-powered agents without requiring coding knowledge."
    },
    {
      question: "How long does it take to deploy an AI agent on my website?",
      answer:
        "Deployment typically takes only a few minutes after configuration."
    },
    {
      question: "Do I need coding skills to set this up?",
      answer:
        "No. The platform is designed for non-technical users."
    },
    {
      question: "What types of data can the AI agent connect with?",
      answer:
        "It can connect with databases, documents, APIs, CRM systems, and more."
    },
    {
      question: "Is the AI Agent customizable to my brand?",
      answer:
        "Yes. You can customize colors, logos, chatbot appearance, and behavior."
    },
    {
      question: "How secure is my data?",
      answer:
        "Your data is protected with enterprise-grade security standards."
    },
    {
      question: "Can I monitor and analyze AI Agent performance?",
      answer:
        "Yes. Analytics dashboards provide performance tracking and insights."
    },
    {
      question: "Can it handle multiple data sources at the same time?",
      answer:
        "Yes. Multiple data sources can be connected simultaneously."
    },
    {
      question:
        "Can I integrate the AI Agent with my existing systems (CRM, ERP, HRMS)?",
      answer:
        "Yes. Integration is supported through APIs and connectors."
    },
    {
      question: "Do you offer a free trial or demo?",
      answer:
        "Yes. Contact us to schedule a demo or start a free trial."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-center text-5xl font-bold text-slate-800 mb-16">Frequently Asked Questions</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {faqData.map((faq, index) => (
          <div key={index} className="bg-[#eef7fd] rounded-2xl p-6 shadow-sm">
            <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full flex items-center justify-between text-left">
              <h3 className="text-lg font-semibold text-slate-800 pr-4">{faq.question}</h3>
              <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">{openIndex === index ? "−" : "+"}</div>
            </button>

            <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-40 mt-4" : "max-h-0"}`}>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;