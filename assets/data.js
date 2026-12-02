/*
  KCG Technique Library content.

  To add a video: paste the YouTube link (or just the video ID) into
  "front" or "side" for that skill. Leave it as "" until it's filmed.
  Example: front: "https://youtu.be/dQw4w9WgXcQ"

  Each skill can also have student notes, shown in the panel that opens
  when a student taps the skill:
    counts    the count structure, if there is a set one (optional)
    tips      what to focus on, 3 to 5 short points
    mistakes  what usually goes wrong
    check     what to look for when watching back your own video
  Write these for students: plain language, Level 1/2/3 only, and no
  judging or score sheet language (that lives in the staff Book).
*/
window.KCG = {
  /* shown at the bottom of every skill panel */
  passoff: {
    title: "Filming your pass-off",
    steps: [
      "Film from the front with your whole body and all of your equipment in the frame.",
      "Have the metronome on at your set tempo, loud enough to hear on the video.",
      "Start with about 16 counts of prep or spinning before the skill, and keep filming through a clean finish.",
      "Send one unedited take. No cuts or trimming.",
      "Aim for 4 clean reps in a row on each side."
    ]
  },

  equipment: [
    {
      id: "flag",
      name: "Flag",
      blurb: "Spins, tosses and medleys",
      levels: {
        1: [
          { group: "Spin techniques", name: "27 Points", front: "", side: "",
            focus: "Flag control and body alignment across the cube",
            tips: [
              "Picture a cube around you and hit the exact same 27 spots every time.",
              "Your body stays still and tall while the flag moves. Let the arms do the work.",
              "Arrive at each point on the count and hold it there. No drifting between points.",
              "Keep the pole and silk on a clean line at every point, not tilted or twisted."
            ],
            mistakes: [
              "Points that are close but not exact, especially the low and back ones you can't see.",
              "Leaning or shifting your hips to reach a point instead of moving the flag.",
              "Rushing into the next point before the count."
            ],
            check: [
              "Do your points line up with the reference video from both the front and the side?",
              "Is your torso in the same place at the end as it was at the start?",
              "Does every point land right on the count?"
            ] },
          { group: "Spin techniques", name: "Drop Spins (L & R)", front: "", side: "",
            focus: "Flat planes, relaxed shoulders, wrist isolation",
            counts: "Count 1, 2, 3 and on. Down on the odd counts, up on the even counts.",
            tips: [
              "Keep the flag on one flat wall beside you, like it's spinning against glass.",
              "Spin from your wrist. Your shoulders stay down and relaxed.",
              "Grab thumbs-down at the tab on every count, the same way each time.",
              "Feel a steady pulse with the metronome and let the spin sit right on it.",
              "Train both sides. Your weaker side needs the extra reps."
            ],
            mistakes: [
              "The flag tipping forward or back off the plane (easiest to see on the side view).",
              "Shoulders creeping up toward your ears as you get tired.",
              "Swinging from the elbow instead of turning the wrist."
            ],
            check: [
              "From the side, does the flag stay on one flat plane the whole time?",
              "Are your shoulders as relaxed at the end as at the start?",
              "Is every grab right on the count, both left and right?"
            ] },
          { group: "Spin techniques", name: "Peggy Spins", front: "", side: "",
            focus: "Smooth grip transitions, wrist flexion, tempo control",
            counts: "Standard 8-count Peggy sequence.",
            tips: [
              "Alternate cleanly between thumbs-down grabs and the open-palm money hand.",
              "Let the wrist bend and turn. A loose wrist makes the grip changes smooth.",
              "Keep the circles the size the sequence asks for, big or small, and change on purpose.",
              "Stay with the metronome so the tempo never speeds up on its own."
            ],
            mistakes: [
              "Grip changes that look like a hiccup in the spin.",
              "Squeezing the pole so the wrist can't turn freely.",
              "Rushing the money-hand counts."
            ],
            check: [
              "Do the grip changes look smooth from the front?",
              "Does the spin stay on tempo for the full sequence?",
              "Do your circles change size where they're supposed to?"
            ] },
          { group: "Spin techniques", name: "Cones", front: "", side: "",
            focus: "Full arm extension, core engaged, steady posture",
            counts: "Top cone on 1 to 4, bottom cone on 5 to 8.",
            tips: [
              "Reach all the way out. Full arm extension makes the cone wide and clear.",
              "Tighten your core so your body stays steady while the pole sweeps around you.",
              "Draw the same size circle every time on both the top and bottom cones.",
              "Stand tall. Your posture shouldn't change between top and bottom."
            ],
            mistakes: [
              "Bent arms that make the cone small and muddy.",
              "Rocking or leaning with the flag.",
              "Top and bottom cones that don't match in size."
            ],
            check: [
              "Are your arms fully extended in every cone?",
              "Does your body stay still while the flag moves?",
              "Do the top and bottom cones look the same size?"
            ] },
          { group: "Spin techniques", name: "Flourishes", front: "", side: "",
            focus: "Relaxed tab grip, open chest, smooth figure-eights",
            counts: "8-count figure-eight pattern.",
            tips: [
              "Hold the tab lightly. A relaxed grip lets the flag flow.",
              "Turn your wrist over and back to keep the figure-eight smooth.",
              "Keep your chest open and lifted, even as the flag passes behind you.",
              "Make the front and back halves of the figure-eight the same size."
            ],
            mistakes: [
              "A tight fist on the tab that makes the flag jerk.",
              "Closing the chest or hunching as the flag goes behind.",
              "Lopsided figure-eights."
            ],
            check: [
              "Does the flag flow without any stops or jerks?",
              "Is your chest open the whole way through?",
              "Are both halves of the figure-eight even?"
            ] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "",
            focus: "Vertical plane, stationary hand, crisp re-grabs",
            counts: "One flip per count.",
            tips: [
              "Keep your hand in one place. The flag moves, your hand doesn't.",
              "Push the pole over your thumb so it flips on a straight up-and-down plane.",
              "Re-grab cleanly at the same spot every time.",
              "Keep your elbow still and your upper body calm."
            ],
            mistakes: [
              "Your hand chasing the flag up or out to the side.",
              "The flip twisting off the vertical plane.",
              "Re-grabbing at a different spot each time."
            ],
            check: [
              "Does your hand stay in one spot through every flip?",
              "From the side, does each flip stay vertical?",
              "Is every re-grab crisp and on the count?"
            ] },
          { group: "Spin techniques", name: "Pull Hits", front: "", side: "",
            focus: "Push-pull together, locked wrists, zero rebound",
            counts: "Freeze on count 8 at each checkpoint.",
            tips: [
              "Push with one hand and pull with the other at the exact same moment.",
              "Use your back muscles, not just your arms, to stop the flag.",
              "Lock your wrists at the checkpoint angle so the flag stops dead.",
              "Hold completely still until the next hit."
            ],
            mistakes: [
              "The pole bouncing or wobbling after the hit.",
              "One hand moving before the other.",
              "Hitting an angle that's close but not exact."
            ],
            check: [
              "Does the flag stop dead with zero bounce?",
              "Is each checkpoint at the right angle?",
              "Are you frozen on count 8?"
            ] },
          { group: "Toss techniques", name: "Vertical Single", front: "", side: "",
            focus: "Squeeze 7, push 8&, release 1, catch 2&",
            counts: "Squeeze 7, push 8&, release 1, catch 2&.",
            tips: [
              "Follow the counts exactly: squeeze on 7, push on 8&, release on 1.",
              "Lift with a straight arm so the flag goes straight up.",
              "Keep the flag flat to the front as it rotates.",
              "Stand tall through the release and the catch.",
              "Catch quietly and firmly on 2&, between your hip and shoulder."
            ],
            mistakes: [
              "Releasing early or late instead of right on 1.",
              "The toss drifting forward or back because the arm bent on the lift.",
              "Reaching or ducking for the catch."
            ],
            check: [
              "Is your release on 1 and your catch on 2&?",
              "Does the flag stay flat and go straight up?",
              "Are you standing tall when you catch?"
            ] },
          { group: "Toss techniques", name: "Pop Toss Single", front: "", side: "",
            focus: "Thumb-pit seat, no stir prep, release 1, catch 2",
            counts: "Release on 1, catch on 2.",
            tips: [
              "Seat the pole in your thumb pit before you release.",
              "There's no stir or wind-up. The toss pops straight from your hand.",
              "Push and pull together to send it up.",
              "Keep the rotation on a clean, flat plane."
            ],
            mistakes: [
              "Adding a little stir or dip before the release.",
              "The pole slipping out of the thumb pit.",
              "Letting the toss tilt off the plane."
            ],
            check: [
              "Is there no wind-up at all before the toss?",
              "Release on 1, catch on 2?",
              "Does the toss stay flat?"
            ] },
          { group: "Toss techniques", name: "Vertical Single+", front: "", side: "",
            focus: "Flat stir, release 1, catch 3 on the opposite end",
            counts: "Prep stir 7-8, push 8&, release 1, catch 3 on the opposite end.",
            tips: [
              "Keep the stir prep flat before you lift.",
              "Go smoothly from the flat stir into the vertical lift with no hitch.",
              "Send it a little higher than a single for the extra half turn.",
              "Watch for the opposite end and catch it on 3."
            ],
            mistakes: [
              "A tilted stir that sends the toss off its plane.",
              "Not enough height, so the catch comes in rushed.",
              "Catching the wrong end."
            ],
            check: [
              "Is your stir flat?",
              "Do you catch the opposite end right on 3?",
              "Does the toss stay on one clean plane?"
            ] },
          { group: "Toss techniques", name: "45 Single", front: "", side: "",
            focus: "Exact 45° angle, lifted elbows, flat diagonal plane",
            tips: [
              "Set your angle at exactly 45 degrees, not flatter and not steeper.",
              "Keep your elbows lifted through the prep and release.",
              "Release along the diagonal so the flag flies on a flat tilted plane.",
              "Catch on the same 45-degree line you threw on."
            ],
            mistakes: [
              "An angle that's closer to vertical or flat than 45.",
              "Dropping your elbows on the release.",
              "The toss wobbling off the diagonal."
            ],
            check: [
              "Is your angle a true 45 degrees?",
              "Do the release and catch happen on the same diagonal?",
              "Are your elbows up?"
            ] }
        ],
        2: [
          { group: "Spin techniques", name: "27 Points (traveling)", front: "", side: "",
            focus: "Hold every point while you travel",
            tips: [
              "Hit the same 27 points from Level 1, now while you move.",
              "Your feet travel, but the flag points stay exact.",
              "Keep your upper body steady so your steps don't shake the flag.",
              "Know where front is the whole time, even as you change direction."
            ],
            mistakes: [
              "Points getting sloppy once your feet start moving.",
              "Bouncing up and down as you walk.",
              "Losing track of front."
            ],
            check: [
              "Are your points as clean moving as they are standing still?",
              "Is your upper body smooth while you travel?",
              "Do you stay oriented to front?"
            ] },
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "",
            focus: "Flat planes over the movement book",
            tips: [
              "Keep drop spins flat while your legs do the season's movement.",
              "Let your upper and lower body work separately. The legs dance, the flag stays clean.",
              "Work through long sets (50 to 100 counts) without tensing up.",
              "Train both hands. The left side needs to look just like the right."
            ],
            mistakes: [
              "The flag tipping off plane during turns or traveling steps.",
              "Tension creeping in late in a long set.",
              "Your weaker side falling behind the stronger one."
            ],
            check: [
              "From the side, is the flag flat while you move?",
              "Are your legs and arms doing separate jobs?",
              "Does your left look like your right?"
            ] },
          { group: "Spin techniques", name: "Peggy Spins (stamina)", front: "", side: "",
            focus: "Grip changes on both sides through tempo shifts",
            tips: [
              "Keep the grip changes smooth on both the right and the left.",
              "Stay flat through half-time and double-time sections.",
              "Hit clean stops at the checkpoints without tensing.",
              "Change circle size on purpose, not because you're getting tired."
            ],
            mistakes: [
              "Grip changes falling apart in the double-time sections.",
              "Shoulders tightening as the set gets longer.",
              "Mushy stops at the checkpoints."
            ],
            check: [
              "Are your grip changes smooth at every tempo?",
              "Are your stops crisp?",
              "Does the left side match the right?"
            ] },
          { group: "Spin techniques", name: "Cones / Carves (around the world)", front: "", side: "",
            focus: "Same cone angle through every facing",
            tips: [
              "Do top and bottom cones while turning through all four facings, to the right and back to the left.",
              "Keep the cone angle the same no matter which way you face.",
              "Switch hands cleanly at the hand changes.",
              "Let your feet turn you while your arms keep drawing the cone."
            ],
            mistakes: [
              "Cones changing size or angle when you turn.",
              "Footwork that's out of time with the flag.",
              "Losing extension on the weaker hand."
            ],
            check: [
              "Is the cone the same at every facing?",
              "Are your turns clean and on time?",
              "Are both hands fully extended?"
            ] },
          { group: "Spin techniques", name: "Flourishes (around the world)", front: "", side: "",
            focus: "Core controls the lower-pole leverage",
            tips: [
              "Your hand sits lower on the pole now, so engage your core to control the extra weight.",
              "Keep the figure-eight on a clean plane through every facing change.",
              "Let the wrist turn smoothly through the wider arcs.",
              "Keep your chest open and stay balanced."
            ],
            mistakes: [
              "The flag pulling you off balance.",
              "Planes going muddy during the turns.",
              "Muscling the flag instead of letting it flow."
            ],
            check: [
              "Do you stay balanced through every turn?",
              "Are the planes clean at each facing?",
              "Does the flag flow without jerks?"
            ] },
          { group: "Spin techniques", name: "Thumb Flip Ladder", front: "", side: "",
            focus: "Tab to bottom tape and back, 8 counts each",
            counts: "8 counts at the tab, 8 at the top tape, 8 at the bottom tape, then back up to the tab.",
            tips: [
              "Adjust your wrist snap as you move down the pole. Lower on the pole needs a different push.",
              "Keep the flag vertical at every tape.",
              "Move between tapes smoothly in 8 counts without breaking tempo.",
              "Keep your hand still while the flag flips."
            ],
            mistakes: [
              "Flips going off plane at the lower tapes.",
              "Stalling or losing a count when you move to the next tape.",
              "The hand traveling with the flip."
            ],
            check: [
              "Is every tape level clean and vertical?",
              "Do you keep tempo as you walk the hand?",
              "Is your hand stationary?"
            ] },
          { group: "Spin techniques", name: "Pull Hits (on the clock)", front: "", side: "",
            focus: "Hit every checkpoint with silent catches",
            tips: [
              "Work around the clock: cross port, vertical, port, flat and reverse port.",
              "Push and pull together on every release.",
              "Match your hand placement exactly when you catch each angle.",
              "Keep your core and upper back engaged so every catch is silent."
            ],
            mistakes: [
              "Angles that drift as you work around the clock.",
              "Silk bouncing after the catch.",
              "Hands landing in a different place on each catch."
            ],
            check: [
              "Is every checkpoint at the right angle?",
              "Are the catches silent with zero bounce?",
              "Do your hands land in the same spots each time?"
            ] },
          { group: "Toss techniques", name: "Vertical Double", front: "", side: "",
            focus: "Release on 1, catch on 3, no shoulder tension",
            counts: "Release on 1, catch on 3.",
            tips: [
              "Push and lift harder than a single, but keep your shoulders relaxed.",
              "Lift with a straight arm so the flag goes straight up.",
              "Release at the same height every time.",
              "Watch the silk through two full turns and catch firmly on 3."
            ],
            mistakes: [
              "Shoulders hunching to get the extra power.",
              "The toss drifting forward because the arm bent.",
              "Catches that bounce or make noise."
            ],
            check: [
              "Release on 1, catch on 3?",
              "Are your shoulders down through the release?",
              "Is the catch quiet with no bounce?"
            ] },
          { group: "Toss techniques", name: "45 Single+", front: "", side: "",
            focus: "Flat diagonal plane at a faster rotation",
            tips: [
              "Release at an exact 45-degree angle.",
              "Snap a little more from the wrist and forearm for the extra half turn.",
              "Keep the flag flat on the diagonal, even though it's spinning faster.",
              "Keep your shoulders open and watch for the opposite end."
            ],
            mistakes: [
              "Slicing the plane with too much snap.",
              "Elbows dropping out of alignment.",
              "Catching the wrong end."
            ],
            check: [
              "Is the angle a true 45?",
              "Is the toss flat on the diagonal?",
              "Is the opposite-end catch clean?"
            ] },
          { group: "Toss techniques", name: "J Single", front: "", side: "",
            focus: "Clean J curve into a vertical release",
            tips: [
              "Draw a smooth J: sweep down, around the bottom and up into the release.",
              "Keep the flag flat through the bottom of the curve.",
              "Tighten your core so you don't lean as you release.",
              "Catch quietly and in time with everyone else."
            ],
            mistakes: [
              "A choppy J with a pause at the bottom.",
              "Leaning back on the release.",
              "The toss going off plane after the curve."
            ],
            check: [
              "Is the J one smooth motion?",
              "Are you upright when you release?",
              "Is the toss flat and the catch silent?"
            ] }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", front: "", side: "",
            focus: "Every Level 2 spin linked with no pauses",
            tips: [
              "Link the Level 2 spins into one phrase: drop spins, Peggy spins, daisy spins, thumb flips and the ladder, pull hits around the clock and flourishes around the world.",
              "No pauses between skills. Each one flows straight into the next.",
              "Keep the flag clean while your legs do the season's movement underneath.",
              "Hold your planes and angles even while you travel, turn and change levels.",
              "Stay calm and lifted in your upper body, even when you're tired."
            ],
            mistakes: [
              "Little stops or resets between skills.",
              "Planes getting sloppy in the second half as you tire.",
              "The movement and the flag fighting each other."
            ],
            check: [
              "Is it one continuous phrase with no pauses?",
              "Are your planes still clean at the end?",
              "Do you look calm and confident all the way through?"
            ] },
          { group: "Medleys", name: "Toss Medley", front: "", side: "",
            focus: "Singles to doubles to the rebound 45, both sides",
            counts: "Single: squeeze 7, push 8&, release 1, catch 2&. Double: release 1, catch 3. Rebound: catch on 2, release right away on 2&.",
            tips: [
              "Go from consecutive singles into singles plus, then doubles on the right and the left.",
              "Finish with the rebound double-to-single 45.",
              "Release at the same height every time.",
              "Recover fast after each catch so you're ready for the next toss."
            ],
            mistakes: [
              "Release height changing from toss to toss.",
              "The left side being weaker than the right.",
              "A late re-release on the rebound."
            ],
            check: [
              "Is your release height consistent?",
              "Are the right and left sides equally clean?",
              "Is the rebound release right on 2&?"
            ] },
          { group: "Seasonal", name: "Seasonal tosses", front: "", side: "",
            focus: "Release on 1, catch on the set checkpoint",
            counts: "Prep on 7-8, release on 1, catch on the checkpoint you're given with a sharp two-hand hold.",
            tips: [
              "These are this season's toss features, so the details come from your staff.",
              "Prep on 7-8 and release right on 1.",
              "Catch on your set checkpoint and lock it with both hands.",
              "Use everything from your Level 1 and Level 2 tosses: flat planes, straight lift, quiet catches."
            ],
            mistakes: [
              "Guessing at the catch count.",
              "A soft hold after the catch.",
              "Forgetting the basics because the toss is new."
            ],
            check: [
              "Is the release right on 1?",
              "Do you catch on the right checkpoint?",
              "Is your two-hand hold sharp?"
            ] }
        ]
      }
    },
    {
      id: "rifle",
      name: "Rifle",
      blurb: "Spins, push hits and the toss ladder",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins", front: "", side: "",
            focus: "Flat vertical plane, relaxed shoulders, steady pulse",
            tips: [
              "Spin the rifle on one flat vertical plane.",
              "Grab at the neck the same way every time.",
              "Turn from your wrist and fingers, not from your shoulder.",
              "Keep a steady pulse with the metronome."
            ],
            mistakes: [
              "Swinging from the shoulder.",
              "The rifle tilting off plane.",
              "Grabs drifting away from the neck."
            ],
            check: [
              "Is the rifle flat from the side view?",
              "Is your hand at the neck every time?",
              "Are your shoulders relaxed?"
            ] },
          { group: "Spin techniques", name: "Tracks / Flourishes", front: "", side: "",
            focus: "Smooth wrist rotation, flat tracking planes",
            tips: [
              "Guide the rifle smoothly around your body in horizontal and figure-eight paths.",
              "Turn the wrist over and back to keep it flowing.",
              "Keep the rifle parallel to the plane you're working on.",
              "Hold lightly at the balance point and keep your chest open."
            ],
            mistakes: [
              "Jerky wrist turns.",
              "The rifle tilting out of the plane.",
              "Hunching as it goes around you."
            ],
            check: [
              "Is the motion smooth with no jerks?",
              "Are the planes flat?",
              "Is your chest open?"
            ] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "",
            focus: "Stationary release hand, crisp re-grabs",
            tips: [
              "Push the rifle over your thumb from the balance point.",
              "Keep your hand in one place and your elbow up.",
              "Keep each flip vertical.",
              "Re-grab crisply and stay calm and centered."
            ],
            mistakes: [
              "Dropping the elbow.",
              "Twisting the wrist so the flip goes off plane.",
              "Your hand moving with the rifle."
            ],
            check: [
              "Is your hand still?",
              "Is each flip vertical?",
              "Are the re-grabs crisp?"
            ] },
          { group: "Toss techniques", name: "Push Hits", front: "", side: "",
            focus: "Push-lift together, locked wrists, zero bounce",
            tips: [
              "Push with one hand and lift with the other at the same moment.",
              "Use your forearms, back and core together to stop the rifle.",
              "Lock your wrists at the exact angle.",
              "Zero bounce after the hit."
            ],
            mistakes: [
              "The rifle rebounding after the hit.",
              "One hand moving early.",
              "Angles that are close but not exact."
            ],
            check: [
              "Is there zero bounce?",
              "Is each angle exact?",
              "Are the hits sharp and on the count?"
            ] },
          { group: "Toss techniques", name: "Doubles", front: "", side: "",
            focus: "Faster push-lift with no shoulder tension",
            tips: [
              "Push and lift faster than a single to get two turns.",
              "Keep your shoulders relaxed.",
              "Release straight up. Don't pull the release hand across your body.",
              "Peak at the same height every time and catch crisply with both hands."
            ],
            mistakes: [
              "Shoulders tensing for power.",
              "Pulling across the body so the toss drifts.",
              "Breaking posture at the catch."
            ],
            check: [
              "Is the toss straight up?",
              "Is the peak height consistent?",
              "Is the two-hand catch clean?"
            ] },
          { group: "Toss techniques", name: "Triples", front: "", side: "",
            focus: "Grounded posture, rifle flat to the front plane",
            tips: [
              "Use an explosive push-lift for three full turns.",
              "Stay grounded through your legs.",
              "Keep the rifle flat to the front.",
              "Track it with your eyes and catch strong."
            ],
            mistakes: [
              "Leaning or rising onto your toes on the release.",
              "The rifle tilting off the front plane.",
              "Soft or late catches."
            ],
            check: [
              "Are you grounded on the release?",
              "Is the rifle flat to the front?",
              "Is the catch strong and on time?"
            ] }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "",
            focus: "Upper and lower body fully separate",
            tips: [
              "Keep drop spins flat while doing pliés, tendus, weight shifts and traveling steps.",
              "Your upper and lower body work separately.",
              "Keep your hand placement clean even when you're working hard.",
              "Relaxed shoulders, steady pulse."
            ],
            mistakes: [
              "The rifle going off plane when your legs move.",
              "Hand placement slipping.",
              "Tension building up."
            ],
            check: [
              "Is the rifle flat while you move?",
              "Is your hand placement consistent?",
              "Is the pulse steady?"
            ] },
          { group: "Spin techniques", name: "Spins & Stops", front: "", side: "",
            focus: "Two-hand lock at the checkpoint, zero bounce",
            tips: [
              "Stop the drop spin phrase sharply at vertical, flat or 45.",
              "Lock both hands at the same moment.",
              "Use your forearms, back and core to absorb the momentum.",
              "Zero bounce."
            ],
            mistakes: [
              "The rifle rebounding at the stop.",
              "Angles that are close but not exact.",
              "One hand arriving late."
            ],
            check: [
              "Is the stop instant with zero bounce?",
              "Is the angle exact?",
              "Do both hands lock together?"
            ] },
          { group: "Spin techniques", name: "Single-Hand Double Time", front: "", side: "",
            focus: "Wrist and finger snap, stationary elbow",
            tips: [
              "Spin at twice the tempo using one hand.",
              "Snap from your wrist and fingers.",
              "Keep your elbow still.",
              "Stay on a flat plane and keep your upper body relaxed."
            ],
            mistakes: [
              "The elbow moving to help.",
              "The rifle going off plane at speed.",
              "Shoulders tensing up."
            ],
            check: [
              "Is your elbow stationary?",
              "Is the rifle flat at speed?",
              "Is your upper body relaxed?"
            ] },
          { group: "Spin techniques", name: "Thumb Flips + Spins", front: "", side: "",
            focus: "Unbroken pulse into one-handed spins",
            tips: [
              "Release a thumb flip and go right into one-handed drop spins.",
              "Keep the pulse unbroken.",
              "Keep the thumb flip vertical.",
              "Keep your spinning hand relaxed and still."
            ],
            mistakes: [
              "A pause between the flip and the spins.",
              "The flip going off plane.",
              "A tight spinning hand."
            ],
            check: [
              "Is the pulse unbroken?",
              "Is the re-entry into the spins smooth?",
              "Is your hand relaxed?"
            ] },
          { group: "Toss techniques", name: "Quads", front: "", side: "",
            focus: "Maximum snap without dipping or leaning",
            tips: [
              "Push-pull harder for four full turns.",
              "Snap from your wrist without dipping your shoulders.",
              "Release straight up with your chest open.",
              "Watch it calmly and catch firmly."
            ],
            mistakes: [
              "Dipping or leaning to get height.",
              "The release tipping off vertical.",
              "Rushed catches."
            ],
            check: [
              "Are you upright on the release?",
              "Is the toss straight up?",
              "Is the catch firm and quiet?"
            ] },
          { group: "Toss techniques", name: "5s", front: "", side: "",
            focus: "Zero lean, flat plane through five rotations",
            tips: [
              "Explosive wrist snap and push-pull for five turns.",
              "Zero lean and no shoulder lift at the release.",
              "Keep the rifle flat through all five turns.",
              "Stop it cleanly on the count."
            ],
            mistakes: [
              "Leaning or lifting the shoulders.",
              "The rifle tilting partway up.",
              "Losing count of the turns."
            ],
            check: [
              "Is there zero lean?",
              "Is it flat through all five?",
              "Is the catch locked in on the count?"
            ] },
          { group: "Toss techniques", name: "Triple (from the butt)", front: "", side: "",
            focus: "Adjust push-pull for the altered grip",
            tips: [
              "Your hands are at the butt end, so adjust your push-pull for the uneven weight.",
              "Keep the rifle flat to the front.",
              "Release straight up.",
              "Catch cleanly at the usual checkpoint."
            ],
            mistakes: [
              "Using the same push as a normal triple and over-rotating.",
              "The rifle tilting.",
              "A messy catch."
            ],
            check: [
              "Does the rotation land right?",
              "Is it flat to the front?",
              "Is the catch crisp?"
            ] },
          { group: "Toss techniques", name: "Triple+", front: "", side: "",
            focus: "Extra half rotation into an opposite-end catch",
            tips: [
              "Add half a turn to the triple. Calibrate your push-lift for it.",
              "Watch for the butt or tip coming around.",
              "Keep the rifle flat.",
              "Catch the opposite end firmly."
            ],
            mistakes: [
              "Under or over-rotating the half.",
              "Losing sight of which end is coming.",
              "Hesitating on the catch."
            ],
            check: [
              "Does it land on the half turn?",
              "Is it flat?",
              "Is the opposite-end catch firm?"
            ] },
          { group: "Toss techniques", name: "Triple+ from the barrel", front: "", side: "",
            focus: "Non-dominant toss hand, flat plane",
            tips: [
              "Release from your non-dominant hand.",
              "Adjust for the weight at the barrel end.",
              "Keep the plane flat on your weaker side.",
              "Catch the opposite end with confidence."
            ],
            mistakes: [
              "The weaker side going off plane.",
              "Not enough push from the non-dominant hand.",
              "A tentative catch."
            ],
            check: [
              "Is the toss as clean as your dominant side?",
              "Is it flat?",
              "Is the catch confident?"
            ] },
          { group: "Toss techniques", name: "Push Hits", front: "", side: "",
            focus: "Sharper accents and exact angles",
            tips: [
              "Same push-lift as Level 1, now sharper.",
              "Hit exact angles every time.",
              "Engage your back and core.",
              "Locked wrists, zero bounce."
            ],
            mistakes: [
              "Hits that are soft.",
              "Angles that drift.",
              "Bounce after the hit."
            ],
            check: [
              "Are the hits sharp?",
              "Are the angles exact?",
              "Is there zero bounce?"
            ] }
        ],
        3: [
          { group: "Medleys", name: "Spin Medley", front: "", side: "",
            focus: "Every spin linked over the movement book",
            tips: [
              "Link one-handed drop spins, stops, single and two-handed double time, thumb flips, backhands and tracks or flourishes around the world.",
              "No pauses between skills.",
              "Keep your upper body clean while your legs do the season's movement.",
              "Keep the planes flat through every facing and speed change.",
              "Crisp stops with zero bounce."
            ],
            mistakes: [
              "Resets between skills.",
              "Planes slipping during speed or grip changes.",
              "Getting tired and losing posture."
            ],
            check: [
              "Is it one continuous phrase?",
              "Are the planes clean all the way through?",
              "Are the stops sharp?"
            ] },
          { group: "Toss techniques", name: "Push Hits (lower body)", front: "", side: "",
            focus: "Sharp hits while the lower body moves",
            tips: [
              "Snap into exact angles during pliés, tendus, weight shifts and turns.",
              "Keep the upper body sharp and the lower body smooth.",
              "Push-pull without shoulder tension.",
              "Don't let the rifle pull you off balance."
            ],
            mistakes: [
              "Hits getting soft when you move.",
              "The rifle pulling your torso.",
              "Angles drifting."
            ],
            check: [
              "Are the hits sharp while moving?",
              "Are the angles exact?",
              "Do you stay balanced?"
            ] },
          { group: "Toss techniques", name: "Toss Ladder (3 through 6)", front: "", side: "",
            focus: "Calibrate each step from 3 up to 6",
            counts: "3, 3.5, 4, 4.5, 5, 5.5, 6.",
            tips: [
              "Step through every rotation from 3 up to 6, including the halves.",
              "Adjust your push-lift for each step without tensing your shoulders.",
              "Release straight up every time.",
              "Watch for full versus half orientation and catch firmly."
            ],
            mistakes: [
              "Using the same push for every step.",
              "Losing the plane at higher rotations.",
              "Mixing up full and half catches."
            ],
            check: [
              "Does each step land on the right rotation?",
              "Is each toss straight up?",
              "Are the catches firm with zero bounce?"
            ] }
        ]
      }
    },
    {
      id: "sabre",
      name: "Sabre",
      blurb: "Hilt and blade tosses, spin medley",
      levels: {
        1: [
          { group: "Spin techniques", name: "Drop Spins (L & R)", front: "", side: "",
            focus: "Relaxed hilt grip, isolated wrist rotation",
            tips: [
              "Spin the sabre on one flat vertical plane.",
              "Hold the hilt without squeezing.",
              "Steer the blade with your fingers and wrist, not your elbow or shoulder.",
              "Keep exact time with the metronome on both sides."
            ],
            mistakes: [
              "A death grip on the hilt.",
              "Swinging from the elbow.",
              "The blade tipping off plane."
            ],
            check: [
              "Is the blade flat from the side?",
              "Is your grip relaxed?",
              "Are both sides on time?"
            ] },
          { group: "Spin techniques", name: "Flourishes / Tracks", front: "", side: "",
            focus: "Tip away from the body, flat planes",
            tips: [
              "Guide the sabre smoothly in horizontal and figure-eight paths.",
              "Turn the wrist over and back.",
              "Keep the tip pointed away from your body.",
              "Keep the blade on a flat plane and your chest open."
            ],
            mistakes: [
              "The tip coming toward your body.",
              "Tilted planes.",
              "A closed chest."
            ],
            check: [
              "Is the tip always away from you?",
              "Are the planes flat?",
              "Is it smooth?"
            ] },
          { group: "Spin techniques", name: "Thumb Flips", front: "", side: "",
            focus: "Stationary hand, re-grab at the balance point",
            tips: [
              "Push the sabre over your thumb from the balance point.",
              "Keep your hand still and your elbow up.",
              "Keep the flip vertical.",
              "Watch the tip into a calm re-grab at the balance point."
            ],
            mistakes: [
              "The hand moving with the sabre.",
              "Twisting the wrist.",
              "Re-grabbing off the balance point."
            ],
            check: [
              "Is your hand still?",
              "Is each flip vertical?",
              "Do you re-grab at the balance point?"
            ] },
          { group: "Toss techniques", name: "Singles and Doubles", front: "", side: "",
            focus: "Flat prep, straight lift, silent catches",
            tips: [
              "Start from a flat prep angle.",
              "Push on the blade with your left hand and lift at the hilt with your right, at the same time.",
              "Send it straight up. Don't pull across your body.",
              "Watch the blade and catch quietly with both hands."
            ],
            mistakes: [
              "A tilted prep.",
              "Pulling across the body.",
              "Noisy catches."
            ],
            check: [
              "Is the prep flat?",
              "Is the lift straight up?",
              "Are the catches silent?"
            ] },
          { group: "Toss techniques", name: "Triples (hilt)", front: "", side: "",
            focus: "Blade flat to the front plane, strong catch",
            tips: [
              "Add rotation from your core and wrists without tensing your shoulders.",
              "Release exactly on time.",
              "Keep the blade flat to the front through three turns.",
              "Stay grounded and catch strong."
            ],
            mistakes: [
              "Shoulders tensing.",
              "The blade tilting.",
              "Late catches."
            ],
            check: [
              "Is the blade flat to the front?",
              "Are you grounded?",
              "Is the catch strong?"
            ] }
        ],
        2: [
          { group: "Spin techniques", name: "Drop Spins (lower body)", front: "", side: "",
            focus: "Flat plane control while traveling",
            counts: "50 to 100 count sets with jazz walks, chassés and directional turns.",
            tips: [
              "Keep the blade flat while doing jazz walks, chassés and turns.",
              "Upper and lower body work separately.",
              "Keep a relaxed hilt grip even when you're working hard.",
              "Stay steady through the long sets."
            ],
            mistakes: [
              "The blade tipping during turns.",
              "A tight grip as you tire.",
              "Footwork pulling the upper body around."
            ],
            check: [
              "Is the blade flat while traveling?",
              "Is your grip relaxed?",
              "Is your upper body steady?"
            ] },
          { group: "Spin techniques", name: "Flourishes / Tracks (around the world)", front: "", side: "",
            focus: "Clean planes through every facing",
            counts: "Continuous 16-count phrases turning through all 4 facings, left and right.",
            tips: [
              "Turn through all four facings, left and right.",
              "Engage your core to control the blade.",
              "Keep the planes clean at every facing change.",
              "Stay open in the chest."
            ],
            mistakes: [
              "Planes going muddy in the turns.",
              "Losing balance.",
              "A closed posture."
            ],
            check: [
              "Are the planes clean at every facing?",
              "Are you balanced?",
              "Is the phrase continuous?"
            ] },
          { group: "Spin techniques", name: "Spins & Stops", front: "", side: "",
            focus: "Freeze on 8 or 16, zero blade bounce",
            counts: "Freeze on count 8 or 16 at vertical, flat or 45 degrees.",
            tips: [
              "Stop the drop spin phrase sharply at vertical, flat or 45.",
              "Absorb the momentum instantly.",
              "Engage your forearms.",
              "Zero blade bounce."
            ],
            mistakes: [
              "Blade bounce at the stop.",
              "Angles that are close but not exact.",
              "A late freeze."
            ],
            check: [
              "Is there zero bounce?",
              "Is the angle exact?",
              "Do you freeze right on 8 or 16?"
            ] },
          { group: "Spin techniques", name: "Fast Time / Speed Spins", front: "", side: "",
            focus: "Double-time wrist snap, both hands",
            counts: "16 to 32 counts of double-time spins on the right and left hands.",
            tips: [
              "Spin at double time.",
              "Snap from the wrist with your elbow still.",
              "Keep the blade flat.",
              "Train both hands and keep your upper body relaxed."
            ],
            mistakes: [
              "The elbow moving.",
              "The blade going off plane at speed.",
              "The weaker hand slowing down."
            ],
            check: [
              "Is your elbow still?",
              "Is the blade flat?",
              "Do both hands keep double time?"
            ] },
          { group: "Toss techniques", name: "Triples (hilt)", front: "", side: "",
            focus: "Prep 7-8, release 1, catch on 4",
            counts: "Prep 7-8, release on 1, catch on 4 at the hilt.",
            tips: [
              "Prep on 7-8 and release on 1.",
              "Use an explosive push-pull.",
              "Keep the blade flat in flight.",
              "Catch at the hilt on 4 with zero rebound."
            ],
            mistakes: [
              "Early or late release.",
              "The blade tilting.",
              "Rebound at the catch."
            ],
            check: [
              "Release on 1, catch on 4?",
              "Is the flight flat?",
              "Is there zero rebound?"
            ] },
          { group: "Toss techniques", name: "Quads (hilt)", front: "", side: "",
            focus: "Prep 7-8, release 1, catch on 5",
            counts: "Prep 7-8, release on 1, catch on 5 at the hilt.",
            tips: [
              "Prep on 7-8 and release on 1.",
              "Snap hard without dipping your shoulders.",
              "Keep the toss on a straight vertical line.",
              "Catch firmly on 5."
            ],
            mistakes: [
              "Shoulder dip.",
              "The toss leaning off vertical.",
              "A soft catch."
            ],
            check: [
              "Release on 1, catch on 5?",
              "Is it straight up?",
              "Is the catch firm?"
            ] },
          { group: "Toss techniques", name: "Single, Double, Triple (blade)", front: "", side: "",
            focus: "Blade releases with clean tracking",
            counts: "Single: catch on 2. Double: catch on 3. Triple: catch on 4.",
            tips: [
              "Release from the blade with your right hand while pushing the hilt with your left.",
              "Adjust for the hilt-heavy weight.",
              "Keep relaxed fingers on the release hand.",
              "Release straight up and catch firmly."
            ],
            mistakes: [
              "Over-rotating from too much push.",
              "A tense release hand.",
              "Tosses drifting off plane."
            ],
            check: [
              "Do you catch on the right count?",
              "Is the toss flat to the front?",
              "Is the catch firm with zero rebound?"
            ] }
        ],
        3: [
          { group: "Medleys", name: "Sabre Spin Medley", front: "", side: "",
            focus: "Every spin linked with no pauses",
            counts: "One continuous phrase of 64 to 128 counts with the metronome, over the movement book.",
            tips: [
              "Link drop spins, fast time, flourishes around the world, thumb flips and stops.",
              "No pauses between skills.",
              "Keep the upper and lower body separate.",
              "Keep the planes accurate and your posture lifted, even when tired."
            ],
            mistakes: [
              "Stops between skills.",
              "Planes slipping late in the phrase.",
              "Posture dropping."
            ],
            check: [
              "Is it continuous?",
              "Are the planes accurate?",
              "Is your posture strong at the end?"
            ] },
          { group: "Spin techniques", name: "Turnaround & Traveling Spins", front: "", side: "",
            focus: "Clean planes through turns and travel",
            counts: "Continuous spins across 32 counts while traveling and turning on 8-count phrases.",
            tips: [
              "Spin through full body turns, traveling and level changes.",
              "Keep the blade's plane and speed the same.",
              "Know where front is the whole time.",
              "Move smoothly through your body."
            ],
            mistakes: [
              "The plane changing in the turns.",
              "Speed changing when you travel.",
              "Losing front."
            ],
            check: [
              "Is the plane the same through turns?",
              "Is the speed steady?",
              "Is your body movement smooth?"
            ] },
          { group: "Toss techniques", name: "Push Hits (lower body)", front: "", side: "",
            focus: "Sharp hits while the lower body moves",
            counts: "Hits on counts 1, 5, 9 and 13 into different checkpoints while moving.",
            tips: [
              "Hit exact checkpoints during pliés, lunges and direction changes.",
              "Keep the upper body sharp and the lower body smooth.",
              "Push-pull together.",
              "Zero blade bounce."
            ],
            mistakes: [
              "Soft hits when you move.",
              "Bounce.",
              "Angles drifting."
            ],
            check: [
              "Are the hits sharp?",
              "Are the checkpoints locked?",
              "Is there zero bounce?"
            ] },
          { group: "Toss techniques", name: "Sabre Toss Ladder (3 to 5)", front: "", side: "",
            focus: "Hilt and blade, each step calibrated",
            counts: "3 (catch on 4), 4 (catch on 5), 5 (catch on 6), from the hilt and the blade.",
            tips: [
              "Step from a 3 up to a 5 from both the hilt and the blade.",
              "Adjust your release for each step.",
              "Keep a steady vertical axis.",
              "Watch the sabre and catch with zero rebound."
            ],
            mistakes: [
              "Same push for every step.",
              "The axis tilting at higher rotations.",
              "Rebound at the catch."
            ],
            check: [
              "Does each step catch on the right count?",
              "Is the axis vertical?",
              "Is there zero rebound?"
            ] },
          { group: "Toss techniques", name: "Under-the-Toss Body Integration", front: "", side: "",
            focus: "Body skills under the toss, clean catch",
            counts: "Release on 1, body skill on 2-3, catch on 4 or 5.",
            tips: [
              "Release a triple or quad, do your body skill underneath, then catch.",
              "Control the toss height so you have time.",
              "Keep track of where the sabre is during the body skill.",
              "Finish in a strong catch position."
            ],
            mistakes: [
              "Too low a toss to fit the body skill.",
              "Losing sight of the sabre.",
              "Being off balance at the catch."
            ],
            check: [
              "Is the toss high enough?",
              "Is the body skill on 2-3?",
              "Is the catch clean on 4 or 5?"
            ] }
        ]
      }
    },
    {
      id: "dance",
      name: "Dance",
      blurb: "Body and movement fundamentals",
      levels: { 1: [], 2: [], 3: [] }
    }
  ]
};
