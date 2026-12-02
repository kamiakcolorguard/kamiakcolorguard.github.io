/*
  KCG Technique Library content.

  To add a video: paste the YouTube link (or just the video ID) into
  "front" or "side" for that skill. Leave it as "" until it's filmed.
  Example: front: "https://youtu.be/dQw4w9WgXcQ"
*/
window.KCG = {
  equipment: [
    {
      id: "flag",
      name: "Flag",
      blurb: "Spins, tosses and medleys",
      levels: {
        1: [
          { group: "Spin techniques", name: "27 Points", focus: "Flag control and body alignment across the cube", front: "", side: "" },
          { group: "Spin techniques", name: "Drop Spins (L & R)", focus: "Flat planes, relaxed shoulders, wrist isolation", front: "", side: "" },
          { group: "Spin techniques", name: "Peggy Spins", focus: "Smooth grip transitions, wrist flexion, tempo control", front: "", side: "" },
          { group: "Spin techniques", name: "Cones", focus: "Full arm extension, core engaged, steady posture", front: "", side: "" },
          { group: "Spin techniques", name: "Flourishes", focus: "Relaxed tab grip, open chest, smooth figure-eights", front: "", side: "" },
          { group: "Spin techniques", name: "Thumb Flips", focus: "Vertical plane, stationary hand, crisp re-grabs", front: "", side: "" },
          { group: "Spin techniques", name: "Pull Hits", focus: "Push-pull together, locked wrists, zero rebound", front: "", side: "" },
          { group: "Toss techniques", name: "Vertical Single", focus: "Squeeze 7, push 8&, release 1, catch 2&", front: "", side: "" },
          { group: "Toss techniques", name: "Pop Toss Single", focus: "Thumb-pit seat, no stir prep, release 1, catch 2", front: "", side: "" },
          { group: "Toss techniques", name: "Vertical Single+", focus: "Flat stir, release 1, catch 3 on the opposite end", front: "", side: "" },
          { group: "Toss techniques", name: "45 Single", focus: "Exact 45° angle, lifted elbows, flat diagonal plane", front: "", side: "" }
        ],
        2: [
          { group: "Spin techniques", name: "27 Points (traveling)", focus: "Hold every point while you travel", front: "", side: "" },
          { group: "Spin techniques", name: "Drop Spins (lower body)", focus: "Flat planes over the movement book", front: "", side: "" },
          { group: "Spin techniques", name: "Peggy Spins (stamina)", focus: "Grip changes on both sides through tempo shifts", front: "", side: "" },
          { group: "Spin techniques", name: "Cones / Carves (around the world)", focus: "Same cone angle through every facing", front: "", side: "" },
          { group: "Spin techniques", name: "Flourishes (around the world)", focus: "Core controls the lower-pole leverage", front: "", side: "" },
          { group: "Spin techniques", name: "Thumb Flip Ladder", focus: "Tab to bottom tape and back, 8 counts each", front: "", side: "" },
          { group: "Spin techniques", name: "Pull Hits (on the clock)", focus: "Hit every checkpoint with silent catches", front: "", side: "" },
          { group: "Toss techniques", name: "Vertical Double", focus: "Release on 1, catch on 3, no shoulder tension", front: "", side: "" },
          { group: "Toss techniques", name: "45 Single+", focus: "Flat diagonal plane at a faster rotation", front: "", side: "" },
          { group: "Toss techniques", name: "J Single", focus: "Clean J curve into a vertical release", front: "", side: "" }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", focus: "Every Level 2 spin linked with no pauses", front: "", side: "" },
          { group: "Medleys", name: "Toss Medley", focus: "Singles to doubles to the rebound 45, both sides", front: "", side: "" },
          { group: "Seasonal", name: "Seasonal tosses", focus: "Release on 1, catch on the set checkpoint", front: "", side: "" }
        ]
      }
    },
    {
      id: "rifle",
      name: "Rifle",
      blurb: "Spins, push hits and the toss ladder",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins", focus: "Flat vertical plane, relaxed shoulders, steady pulse", front: "", side: "" },
          { group: "Spin techniques", name: "Tracks / Flourishes", focus: "Smooth wrist rotation, flat tracking planes", front: "", side: "" },
          { group: "Spin techniques", name: "Thumb Flips", focus: "Stationary release hand, crisp re-grabs", front: "", side: "" },
          { group: "Toss techniques", name: "Push Hits", focus: "Push-lift together, locked wrists, zero bounce", front: "", side: "" },
          { group: "Toss techniques", name: "Doubles", focus: "Faster push-lift with no shoulder tension", front: "", side: "" },
          { group: "Toss techniques", name: "Triples", focus: "Grounded posture, rifle flat to the front plane", front: "", side: "" }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", focus: "Upper and lower body fully separate", front: "", side: "" },
          { group: "Spin techniques", name: "Spins & Stops", focus: "Two-hand lock at the checkpoint, zero bounce", front: "", side: "" },
          { group: "Spin techniques", name: "Single-Hand Double Time", focus: "Wrist and finger snap, stationary elbow", front: "", side: "" },
          { group: "Spin techniques", name: "Thumb Flips + Spins", focus: "Unbroken pulse into one-handed spins", front: "", side: "" },
          { group: "Toss techniques", name: "Quads", focus: "Maximum snap without dipping or leaning", front: "", side: "" },
          { group: "Toss techniques", name: "5s", focus: "Zero lean, flat plane through five rotations", front: "", side: "" },
          { group: "Toss techniques", name: "Triple (from the butt)", focus: "Adjust push-pull for the altered grip", front: "", side: "" },
          { group: "Toss techniques", name: "Triple+", focus: "Extra half rotation into an opposite-end catch", front: "", side: "" },
          { group: "Toss techniques", name: "Triple+ from the barrel", focus: "Non-dominant toss hand, flat plane", front: "", side: "" },
          { group: "Toss techniques", name: "Push Hits", focus: "Sharper accents and exact angles", front: "", side: "" }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", focus: "Every spin linked over the movement book", front: "", side: "" },
          { group: "Toss techniques", name: "Push Hits (lower body)", focus: "Sharp hits while the lower body moves", front: "", side: "" },
          { group: "Toss techniques", name: "Toss Ladder (3 through 6)", focus: "Calibrate each step from 3 up to 6", front: "", side: "" }
        ]
      }
    },
    {
      id: "sabre",
      name: "Sabre",
      blurb: "Hilt and blade tosses, spin medley",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins (L & R)", focus: "Relaxed hilt grip, isolated wrist rotation", front: "", side: "" },
          { group: "Spin techniques", name: "Flourishes / Tracks", focus: "Tip away from the body, flat planes", front: "", side: "" },
          { group: "Spin techniques", name: "Thumb Flips", focus: "Stationary hand, re-grab at the balance point", front: "", side: "" },
          { group: "Toss techniques", name: "Singles and Doubles", focus: "Flat prep, straight lift, silent catches", front: "", side: "" },
          { group: "Toss techniques", name: "Triples (hilt)", focus: "Blade flat to the front plane, strong catch", front: "", side: "" }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", focus: "Flat plane control while traveling", front: "", side: "" },
          { group: "Spin techniques", name: "Flourishes / Tracks (around the world)", focus: "Clean planes through every facing", front: "", side: "" },
          { group: "Spin techniques", name: "Spins & Stops", focus: "Freeze on 8 or 16, zero blade bounce", front: "", side: "" },
          { group: "Spin techniques", name: "Fast Time / Speed Spins", focus: "Double-time wrist snap, both hands", front: "", side: "" },
          { group: "Toss techniques", name: "Triples (hilt)", focus: "Prep 7-8, release 1, catch on 4", front: "", side: "" },
          { group: "Toss techniques", name: "Quads (hilt)", focus: "Prep 7-8, release 1, catch on 5", front: "", side: "" },
          { group: "Toss techniques", name: "Single, Double, Triple (blade)", focus: "Blade releases with clean tracking", front: "", side: "" }
        ],
        3: [
          { group: "Medleys", name: "Sabre Spin Medley", focus: "Every spin linked with no pauses", front: "", side: "" },
          { group: "Spin techniques", name: "Turnaround & Traveling Spins", focus: "Clean planes through turns and travel", front: "", side: "" },
          { group: "Toss techniques", name: "Push Hits (lower body)", focus: "Sharp hits while the lower body moves", front: "", side: "" },
          { group: "Toss techniques", name: "Sabre Toss Ladder (3 to 5)", focus: "Hilt and blade, each step calibrated", front: "", side: "" },
          { group: "Toss techniques", name: "Under-the-Toss Body Integration", focus: "Body skills under the toss, clean catch", front: "", side: "" }
        ]
      }
    },
    {
      id: "dance",
      name: "Dance",
      blurb: "Body and movement fundamentals",
      levels: { 1: [], 2: [], 3: [] }
    }
  ],

  block: {
    name: "The KCG Block",
    blurb: "The technique warm-up the whole guard runs together at every rehearsal. Learn it from memory with clean planes, counts and checkpoints.",
    front: "",
    side: ""
  }
};
