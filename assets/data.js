/*
  KCG Technique Library content.

  To add a video: paste the YouTube link (or just the video ID) into
  "front" or "side" for that skill. Leave it as "" until it is filmed.
  Example: front: "https://youtu.be/dQw4w9WgXcQ"

  Each skill also has student notes for the panel that opens when a
  student taps the skill. They are empty until the videos are filmed:
    counts    the count structure, as one line of text
    focus     what to focus on, a list of short points
  Example: focus: ["Keep the flag flat to the front.", "Catch on 2&."]
  While focus is empty, the panel shows "Coming soon" in that spot.

  SHOW OF THE MONTH (home page)
  Once a month, fill in showOfTheMonth below. Until "video" has a
  YouTube link in it, the home page shows a "Coming soon" card. Any note
  left empty ("" or []) is simply left off the page.
    label      the section name shown above the show
    month      e.g. "January 2027"
    guard      the guard's name
    show       the show's title
    year       the year it was performed, e.g. "2019"
    video      the YouTube link
    about      a short paragraph: why we picked it, history, why it matters
    lookFor    things to watch for, a list of short points
    favorites  staff favorite moments, a list (timestamps like "2:15" help)
*/
window.KCG = {
  showOfTheMonth: {
    label: "Show of the month",
    month: "",
    guard: "",
    show: "",
    year: "",
    video: "",
    about: "",
    lookFor: [],
    favorites: []
  },
  equipment: [
    {
      id: "flag",
      name: "Flag",
      blurb: "Spins, tosses and medleys",
      levels: {
        1: [
          { group: "Spin techniques", name: "27 Points", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Drop Spins (L & R)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Peggy Spins", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Cones", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Flourishes", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Pull Hits", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Vertical Single", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Pop Toss Single", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Vertical Single+", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "45 Single", front: "", side: "", counts: "", focus: [] }
        ],
        2: [
          { group: "Spin techniques", name: "27 Points (traveling)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Peggy Spins (stamina)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Cones / Carves (around the world)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Flourishes (around the world)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Thumb Flip Ladder", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Pull Hits (on the clock)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Vertical Double", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "45 Single+", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "J Single", front: "", side: "", counts: "", focus: [] }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", front: "", side: "", counts: "", focus: [] },
          { group: "Medleys", name: "Toss Medley", front: "", side: "", counts: "", focus: [] },
          { group: "Seasonal", name: "Seasonal tosses", front: "", side: "", counts: "", focus: [] }
        ]
      }
    },
    {
      id: "rifle",
      name: "Rifle",
      blurb: "Spins, push hits and the toss ladder",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Tracks / Flourishes", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Push Hits", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Doubles", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triples", front: "", side: "", counts: "", focus: [] }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Spins & Stops", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Single-Hand Double Time", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Thumb Flips + Spins", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Quads", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "5s", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triple (from the butt)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triple+", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triple+ from the barrel", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Push Hits", front: "", side: "", counts: "", focus: [] }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Push Hits (lower body)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Toss Ladder (3 through 6)", front: "", side: "", counts: "", focus: [] }
        ]
      }
    },
    {
      id: "sabre",
      name: "Sabre",
      blurb: "Hilt and blade tosses, spin medley",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins (L & R)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Flourishes / Tracks", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Singles and Doubles", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triples (hilt)", front: "", side: "", counts: "", focus: [] }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Flourishes / Tracks (around the world)", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Spins & Stops", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Fast Time / Speed Spins", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Triples (hilt)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Quads (hilt)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Single, Double, Triple (blade)", front: "", side: "", counts: "", focus: [] }
        ],
        3: [
          { group: "Medleys", name: "Sabre Spin Medley", front: "", side: "", counts: "", focus: [] },
          { group: "Spin techniques", name: "Turnaround & Traveling Spins", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Push Hits (lower body)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Sabre Toss Ladder (3 to 5)", front: "", side: "", counts: "", focus: [] },
          { group: "Toss techniques", name: "Under-the-Toss Body Integration", front: "", side: "", counts: "", focus: [] }
        ]
      }
    },
    {
      id: "dance",
      name: "Dance",
      blurb: "Body and movement fundamentals",
      levels: {
        1: [],
        2: [],
        3: []
      }
    }
  ]
};
