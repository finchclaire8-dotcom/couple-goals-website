import founders from '../assets/our-story.jpg'

export function SuccessStoriesSection() {
  return <section className="wrap split" id="stories">
    <svg className="photo" viewBox="780 50 2500 2500" role="img"
      aria-label="Claire and Tom sitting in the doorway of their campervan">
      <defs>
        <clipPath id="story-frame">
          <rect x="1090" y="210" width="1990" height="2180" rx="145" />
          {/* Extend the frame along the rear and front contours of the van. */}
          <path d="M1230 1047 H1012 Q968 1047 955 1080
            Q882 1290 872 1466 L867 1545 862 1600 862 1735
            H854 L849 1751 H832 L829 1794 H843 L854 1960
            Q866 1971 914 1969 L927 1980 1135 2000
            Q1145 2078 1230 2107 Z" />
          <path d="M2830 1410 L2956 1507 3032 1546 3095 1599
            L3130 1664 Q3205 1685 3230 1730 L3240 1885
            L3190 1957 3078 1970 3076 1950 3050 1949
            Q3028 2088 2830 2066 Z" />
        </clipPath>
      </defs>
      <image href={founders} width="3888" height="2592" clipPath="url(#story-frame)" />
    </svg>
    <div>
      <h2>Our story</h2>
      <p>At the start of 2020, we were travelling full time and working on the road. We spent our days together, dreaming up our next adventure. Then COVID hit, we came home and suddenly, while we were isolating apart, even a dinner for two felt a long way off.</p>
      <p>We missed each other. And we missed making plans together. Tom thought it might help to have something to look forward to, so we each wrote down a few things we’d love to do in the year ahead.</p>
      <p>When we finally got to sit across the table from each other again, we brought our lists along. Over dinner, we took turns sharing our ideas and wrote one list together. It felt good to be making plans for two again. That was our very first List Night.</p>
      <p>We checked in with each other throughout the year, ticking things off as we went. A year later, we sat down with that same list. We had a good laugh about the things that hadn’t quite gone to plan, celebrated how far we’d come and shared our hopes for the year ahead.</p>
      <p>We’ve made a date of it every year since. In 2026, we added something special to our list. We wanted other couples to know that lovely feeling of sitting down together and dreaming about what comes next. That’s how Couple Goals began.</p>
      <strong>Claire &amp; Tom</strong>
    </div>
  </section>
}
