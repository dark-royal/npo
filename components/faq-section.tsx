'use client';

import { useState } from 'react';

const faqs = [
    {
        question: 'How can I become a sponsor?',
        answer: 'We welcome sponsors! Please contact us via email at npo@example.com or use the contact form above with "Sponsorship" as the subject. Our team will reach out to discuss sponsorship opportunities and packages.',
    },
    {
        question: 'Can I perform or showcase at the event?',
        answer: 'Absolutely! We love showcasing local talent. Please send us an email with your performance details, including type of performance, duration, and any special requirements. Applications are reviewed on a rolling basis.',
    },
    {
        question: 'Is parking available at the venue?',
        answer: 'Yes, there is ample parking available at the venue. Parking is complimentary for all event attendees. Additional street parking is also available nearby.',
    },
    {
        question: 'Are children welcome?',
        answer: 'Yes! This is a family-friendly event. We have activities suitable for all ages and encourage families to attend together.',
    },
    {
        question: 'What should I bring to the event?',
        answer: 'Just bring yourself, your family, and friends! Everything else will be provided. If you have any special dietary restrictions, please let us know when registering.',
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Frequently Asked Questions
            </h3>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                        >
                            <span className="font-semibold text-gray-900">{faq.question}</span>
                            <svg
                                className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${openIndex === index ? 'transform rotate-180' : ''
                                    }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {openIndex === index && (
                            <div className="px-4 pb-4 pt-0 text-gray-600 bg-gray-50">
                                <p>{faq.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
