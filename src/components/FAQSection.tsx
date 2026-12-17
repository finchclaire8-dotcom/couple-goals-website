
export function FAQSection() {

  const faqSections = [
    {
      title: "💡 About the App",
      faqs: [
        {
          question: "What is Couple Goals?",
          answer: "Couple Goals is a goal-tracking app for couples. It starts with List Night, a yearly date night where you dream together and make a list of what you’d each love to achieve and what you want to do together. Throughout the year, you’re each other’s Goal Buddy, keeping each other accountable, cheering each other on and celebrating the little wins. When List Night comes around again, you look back at how far you’ve come and decide what’s next. Big dreams are better together, one small step at a time."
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
          answer: "List Night is your yearly date night to set goals together. Whether it’s dinner out, a picnic in the park or a cosy evening in, it’s a chance for just the two of you to take a break from your routine and dream about the year ahead.\n\nBefore the date, each of you writes down your personal goals and a few things you’d love to achieve together. On the night, take turns sharing your lists and talking about why each goal matters to you. Pick a first step for each goal and ask each other, “How can I help?”\n\nNext year, start List Night by looking back at what you ticked off, celebrating what went well and having a laugh about the things that didn’t quite go to plan. Then let each other’s ideas inspire your next list."
        },
        {
          question: "When can we start our Couple Goals year?",
          answer: "Whenever suits you both! You don’t have to wait until January. If summer is when you feel most motivated to get out and tick things off your list, make that the start of your Couple Goals year.\n\nSet your List Night date in the Couple Goals app to see how many days you have left to achieve your goals before your next List Night."
        },
        {
          question: "How do check-ins work?",
          answer: "We recommend checking in once a week or once a month, whichever works best for you both. Even if you’re only working towards one goal, you’re already winning. It’s about progress, not perfection.\n\nStart by celebrating a little win, then take turns asking each other, “What’s been tricky?” and “What could I do to make it easier?” Agree on one small step to take before your next check-in and keep cheering each other on along the way."
        },
        {
          question: "What happens next year?",
          answer: "It’s time for your next List Night! Before the date, each of you can jot down a few ideas for the year ahead so you’ve got some dreams to share.\n\nOn the night, start with last year’s list. Celebrate the goals you ticked off, talk about what went well and what you’d like to do differently, and have a laugh about the things that didn’t quite go to plan.\n\nThen take turns sharing your ideas for the year ahead. Dream big together, choose your personal and shared goals, and talk about how you’ll support each other. Add your new list to the Couple Goals app and pick a first step you’re excited to take."
        }
      ]
    },
    {
      title: "💕 For Couples",
      faqs: [
        {
          question: "Can we both edit shared goals?",
          answer: "Yes, either of you can add a shared goal or make changes to it. So if one of you adds “Go camping together” to your list, the other can tick it off when you get home."
        },
        {
          question: "What are \"Goal Buddies\"?",
          answer: "A Goal Buddy is someone you can dream big with, whether that’s your partner, a friend or a family member. You decide what you’d love to do together and make a plan to get there. You help each other with your personal goals too, and when either of you ticks something off your list, you both get to celebrate."
        }
      ]
    }
  ];

  return <section id="faq" className="wrap">
    <h2>Frequently asked questions</h2>
    {faqSections.flatMap(section => section.faqs).map(({ question, answer }) =>
      <details key={question}>
        <summary>{question}</summary>
        {answer.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </details>
    )}
  </section>
}
