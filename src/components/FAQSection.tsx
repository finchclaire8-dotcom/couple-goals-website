
export function FAQSection() {

  const faqSections = [
    {
      title: "💡 About the App",
      faqs: [
        {
          question: "What is Couple Goals?",
          answer: "Couple Goals is a goal-tracking app designed to help you set yearly goals — both personal and shared — and stay motivated throughout the year. It's built to make reflection, progress, and celebration part of your routine."
        },
        {
          question: "Is Couple Goals just for couples, or can I use it on my own?",
          answer: "While it started as a couple's idea, anyone can use Couple Goals. Whether solo or with a Goal Buddy, it's designed to help you focus on growth and build lasting habits."
        },
        {
          question: "Why is it called \"Couple Goals\"?",
          answer: "The name comes from our yearly List Night, when we choose goals as a couple and decide how to support each other’s personal plans."
        }
      ]
    },
    {
      title: "🧭 How It Works",
      faqs: [
        {
          question: "What is a \"List Night\"?",
          answer: "\"List Night\" is your yearly goal-setting date night — a chance to step away from the routine and dream together. Go out for dinner, grab a drink, or have a cosy picnic in the park — just the two of you. It's your time to talk about what you want to achieve in the year ahead, reflect on the past, and set goals that inspire you both."
        },
        {
          question: "How do check-ins work?",
          answer: "We recommend regular check-ins — monthly or every few months — to see how things are going. Reflect, adjust, and encourage each other. It's about progress, not perfection."
        },
        {
          question: "What happens at the end of the year?",
          answer: "Plan a reflection night — look back at everything you accomplished, celebrate wins, laugh at the fails, and get ready to start fresh with a new list."
        }
      ]
    },
    {
      title: "💕 For Couples",
      faqs: [
        {
          question: "Can we both edit shared goals?",
          answer: "Yes! Both partners can add, edit, and update shared goals — making teamwork easy and natural."
        },
        {
          question: "What are \"Goal Buddies\"?",
          answer: "A Goal Buddy is someone who joins you on your journey — your partner, a friend, or anyone who helps you stay motivated and accountable."
        }
      ]
    }
  ];

  return <section id="faq" className="wrap">
    <h2>Frequently asked questions</h2>
    {faqSections.flatMap(section => section.faqs).map(({ question, answer }) =>
      <details key={question}>
        <summary>{question}</summary>
        <p>{answer}</p>
      </details>
    )}
  </section>
}
