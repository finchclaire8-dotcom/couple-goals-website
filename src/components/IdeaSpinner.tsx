import { useRef, useState, type CSSProperties } from 'react'
import { Check, Sparkles } from 'lucide-react'

const categories = [
  { name: 'Stretch Goal', ink: '#59359a', tint: '#f0eaff', ideas: [
    'Learn enough of a new language to spend a whole dinner speaking it together.',
    'Train for a charity walk and choose a cause that matters to you both.',
    'Make a short film about your year and host a premiere at home.',
    'Learn a dance routine together and perform it at your next List Night.',
    'Grow everything you need for a salad from seed.',
    'Write and illustrate a children’s book together.',
    'Complete a long-distance trail together, one weekend at a time. Mark each stretch on a map as you go.',
    'Learn to play a duet from scratch and record it together by your next List Night.',
    'Organise a community swap day where neighbours can trade books, clothes or toys.',
    'Take one photo each every week for a year. Pair them up in an album to see your year through each other’s eyes.',
    'Restore a second-hand piece of furniture together, from the first sketch to the final coat of paint.',
    'Cook a dish from a different country every month. Host a three-course dinner with your favourites at the end of the year.',
    'Train together for a cycling challenge and plan a route further than either of you has ridden in a day.',
    'Design a board game together, test it with friends and refine the rules until they can play without your help.',
    'Interview six people you love and turn their stories into a family podcast.',
    'Build a website together for a local group that could use a hand.',
    'Learn enough sign language to introduce yourselves and chat about your hobbies.',
    'Plan and complete a weekend trip using only public transport and a budget you set together.',
    'Put on a charity quiz night, from writing the questions to finding a venue.',
    'Spend a year spotting and identifying 50 different birds together.',
  ] },
  { name: 'Home', ink: '#175896', tint: '#e5f2ff', ideas: [
    'Turn a neglected corner into a cosy spot for two using things you already own.',
    'Frame three photos that remind you of your favourite days together.',
    'Choose one drawer each to clear out before your next check-in.',
    'Plant a windowsill herb garden and cook your first meal with the harvest.',
    'Make a recipe book with five favourites from each of your families.',
    'Fix one little thing around the house that you’ve both been putting off.',
    'Make a weekly rota for the jobs you both tend to put off. Swap after a month.',
    'Put a basket by the door for donations and empty it at a charity shop once a month.',
    'Sort your kitchen cupboards and plan three meals around what needs using up.',
    'Create a little gallery of postcards and tickets from places you’ve been together.',
    'Give every charger and cable a home and label the ones you always mix up.',
    'Make a shared folder for appliance manuals, receipts and warranties.',
    'Turn a sunny windowsill into a plant nursery and give your first cuttings to friends.',
    'Make your bedroom a calmer space by finding a new home for work kit.',
    'Choose a colour scheme together and refresh one room on a budget you agree.',
    'Sort a year’s worth of digital photos into shared albums.',
    'Set up a landing spot for keys, bags and post so mornings run more smoothly.',
    'Borrow a tool and learn to fix a squeaky door or a wobbly chair together.',
    'Host a clothes swap to give the outfits at the back of your wardrobes a second life.',
    'Clear the kitchen table every evening for a week and eat breakfast there together.',
  ] },
  { name: 'Money/Work', ink: '#a02c33', tint: '#ffebea', ideas: [
    'List your shared bills, when they’re due and who pays each one. Set reminders for the next payment dates.',
    'Check last month’s subscriptions together. Cancel any you no longer use and add up the monthly saving.',
    'Before your broadband contract renews, compare two quotes and ask your provider to match the better deal.',
    'Add up last month’s food spending, agree a weekly budget and check how it’s going after four weeks.',
    'Swap CVs this week and help each other add one recent achievement with a specific result.',
    'Practise a pay review together. Take turns explaining three ways your work has made a difference.',
    'List the big annual costs coming up, from car repairs to birthdays. Work out what you can set aside each payday.',
    'Find three things at home you no longer use. Photograph them and put them up for sale this weekend.',
    'Compare the cost of your usual commute with one alternative. Try the cheaper route for a week if it fits your shifts.',
    'Check your next payslips against the hours you worked. Flag any missing overtime or expenses with payroll.',
    'Set up job alerts for roles that match the pay, hours and travel time you’d each be happy with.',
    'Pick a real job advert and take turns asking each other three interview questions based on it.',
    'Check which benefits your employers offer. Pick one you’d use and find out how to sign up this week.',
    'Compare your work schedules for the next month and agree who’ll handle meals and chores on busy days.',
    'Gather outstanding work receipts and submit any expenses you’re owed this week.',
    'Compare your mobile bills with the data you actually use before your next renewal.',
    'Put your annual leave calendars side by side and request a few days off together.',
    'Check for unused gift cards and plan how to use them before they expire.',
    'Pack lunches for a working week and compare the cost with your usual lunch spend.',
    'Choose one skill from a job advert and finish a free course on it this month.',
  ] },
  { name: 'Health', ink: '#11633c', tint: '#def8eb', ideas: [
    'Take a walk together after dinner once a week for a month.',
    'Try three new ways to move together and keep the one that makes you laugh most.',
    'Cook a meal together with a vegetable neither of you has tried.',
    'Spend the first half hour of Sunday mornings together without your phones.',
    'Take turns planning a relaxing evening after a busy week.',
    'Find a peaceful outdoor spot and visit it together once each season.',
    'Take turns picking a new walking route every Sunday for a month.',
    'Try a beginner’s class together at your local leisure centre.',
    'Set aside ten minutes after work to unwind together before tackling chores.',
    'Book any routine dental check-ups you’ve been putting off.',
    'Make a batch of soup together and freeze portions for busy evenings.',
    'Try a phone-free bedtime routine for a week and compare how you feel in the mornings.',
    'Learn a simple stretching routine you can do together on a break.',
    'Swap one indoor catch-up each week for a chat in the fresh air.',
    'Make a list of five easy dinners you both enjoy for nights when you’re tired.',
    'Try a new fruit from the market each week and rate your favourites.',
    'Spend an afternoon gardening together at home or in a community garden.',
    'Pick a favourite album and dance through the first three songs together.',
    'Take a first aid course together and practise what you learn.',
    'Choose a regular time to check in on how you’re both feeling and what would help.',
  ] },
  { name: 'Adventure', ink: '#8a4000', tint: '#ffedd8', ideas: [
    'Pack breakfast the night before and watch the sunrise somewhere new.',
    'Take a train to a town neither of you has visited and explore for the day.',
    'Plan a mystery day out each, revealing only what to wear.',
    'Visit four local landmarks you’ve always meant to see.',
    'Spend a night under the stars, even if it’s just in the garden.',
    'Choose a nearby place on the map at random and take a picnic there.',
    'Follow a local history trail and find the oldest building on your route.',
    'Go geocaching together and find your first three hidden caches.',
    'Visit a nature reserve at dusk and see what wildlife comes out.',
    'Pick a bus route you’ve never taken and explore the last stop.',
    'Take a ferry ride together, even if it’s just across the river.',
    'Plan a day out around a food market and choose a new snack for each other.',
    'Explore a nearby town using a paper map for the day.',
    'Find a public viewpoint and go back at sunrise and sunset to compare the view.',
    'Try a guided canoe trip together.',
    'Visit a free museum and each find the strangest thing in the collection.',
    'Take a camera on a colour hunt and photograph ten things in the same shade.',
    'Spend a day exploring a place one of you loved as a child.',
    'Go to a local festival neither of you has heard of before.',
    'Find a dark spot on a clear evening and learn to recognise three constellations.',
  ] },
  { name: 'Relationship', ink: '#a40752', tint: '#ffe4f2', ideas: [
    'Recreate your first date and share what you remember most about it.',
    'Write letters to each other to open at your next List Night.',
    'Take turns planning a surprise date every other month.',
    'Make a playlist of songs from your time together and dance to it in the kitchen.',
    'Start a jar of favourite moments and read them together at the end of the year.',
    'Teach each other a hobby you loved growing up.',
    'Plan an evening where you each bring three questions you’ve never asked the other.',
    'Leave a handwritten thank-you note for each other once a week for a month.',
    'Take turns cooking a dish that reminds you of home and tell the story behind it.',
    'Choose a book to read together and chat about it over breakfast each Sunday.',
    'Make a list of little things that help after a hard day and try one for each other.',
    'Record a voice message together for yourselves to hear in five years.',
    'Pick a tiny anniversary only you two remember and invent a way to celebrate it.',
    'Ask each other what makes you feel appreciated and put one answer into practice this week.',
    'Set aside a monthly dinner where work and household admin are off the menu.',
    'Write ten low-cost date ideas on slips of paper and draw one each month.',
    'Make a photo album of ordinary moments you want to remember.',
    'Pick a cause you both care about and volunteer together for an afternoon.',
    'Plan a video date where you both cook the same meal if you’re spending time apart.',
    'Choose a little ritual for saying goodbye in the morning and try it for a fortnight.',
  ] },
  { name: 'Doable Goal', ink: '#394251', tint: '#edf0f5', ideas: [
    'Print one favourite photo of you both and put it on the fridge.',
    'Make a date to watch a film you’ve both been meaning to see.',
    'Try a new breakfast recipe together this weekend.',
    'Pick a song each and share the memories behind it over a cup of tea.',
    'Put a date in the diary to catch up with a friend you both miss.',
    'Choose a board game and play a round after dinner this week.',
    'Send someone a postcard together this week.',
    'Make a shared shopping list and add the things you always forget.',
    'Visit your local library and pick a book for each other.',
    'Have a living room picnic with whatever is in the fridge.',
    'Take a photo together in a favourite spot this weekend.',
    'Learn to make one new hot drink at home.',
    'Pick a puzzle and solve it together over breakfast.',
    'Drop off a bag of recycling you’ve been meaning to take out.',
    'Spend ten minutes clearing out the kitchen junk drawer.',
    'Watch the sunset together from the nearest good spot.',
    'Try a different route on your next walk to the shops.',
    'Write down one thing you’re each looking forward to this week.',
    'Make a birthday reminder for someone whose big day always sneaks up on you.',
    'Choose a favourite dessert and share it on an ordinary weeknight.',
  ] },
]

export function IdeaSpinner() {
  const [category, setCategory] = useState(categories[0])
  const [idea, setIdea] = useState('')
  const [reel, setReel] = useState<string[]>([])

  const history = useRef(new Map<string, string[]>())

  function land(text: string) {
    const seen = history.current.get(category.name) ?? []
    history.current.set(category.name, seen.length === category.ideas.length ? [text] : [...seen, text])
    setIdea(text)
    setReel([])
  }

  function spin() {
    if (reel.length) return
    const seen = history.current.get(category.name) ?? []
    const excluded = seen.length === category.ideas.length ? seen.slice(-1) : seen
    const choices = category.ideas.filter(text => !excluded.includes(text))
    const next = choices[Math.floor(Math.random() * choices.length)]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      land(next)
      return
    }
    // Keep the reel speed consistent as categories grow.
    const start = Math.floor(Math.random() * category.ideas.length)
    const previews = [...category.ideas.slice(start), ...category.ideas.slice(0, start)]
      .filter(text => text !== next && text !== idea).slice(0, 4)
    setReel([idea || 'What could we do together?', ...previews, next])
  }

  return <div className="idea-spinner">
    <p>Need a little inspiration? Pick a category and spin for a goal to add to your list.</p>
    <div className="idea-categories" role="group" aria-label="Goal category">
      {categories.map(item =>
        <button key={item.name} type="button" aria-pressed={item === category}
          style={{ color: item.ink, background: item.tint }}
          onClick={() => {
            if (item === category) return
            setReel([])
            setIdea('')
            setCategory(item)
          }}>
          {item === category && <Check size={16} aria-hidden="true" />}{item.name}
        </button>
      )}
    </div>
    <div className="idea-window">
      <div role="status" aria-atomic="true">
        {!reel.length && (idea || 'What could we do together?')}
      </div>
      {reel.map((text, i) =>
        <div key={i} aria-hidden="true" className="idea-slide"
          style={{ '--from': i * 100 + '%', '--to': (i - reel.length + 1) * 100 + '%' } as CSSProperties}
          onAnimationEnd={i === 0 ? () => land(reel[reel.length - 1]) : undefined}>{text}</div>
      )}
    </div>
    <button type="button" className="button" aria-disabled={!!reel.length} onClick={spin}>
      <Sparkles aria-hidden="true" size={20} />{reel.length ? 'Spinning…' : idea ? 'Spin again' : 'Spin for an idea'}
    </button>
  </div>
}
