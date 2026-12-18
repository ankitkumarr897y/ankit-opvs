/* ============================================================
   NAYA DESIGN / PROJECT ADD KARNA HAI? Bas ye file edit karo.
   ------------------------------------------------------------
   1. Apni design image ka naam chhota English me rakho,
      space bilkul nahi. Jaise: meri-nayi-thumbnail.jpg
      Image compress mat karo — original full quality file
      hi rakho, website par hamesha full colour dikhegi.
   2. Wahi ek file dono folder me daalo:
        images/work/       (gallery card ke liye)
        images/work-full/  (click karne par badi image)
      Dono jagah file ka naam ek hi rakho.
   3. Neeche ek purana block copy karo ( { se }, tak ),
      list ke SABSE UPAR paste karo, aur ye badlo:
        title    = project ka naam
        category = "gaming" ya "finance" ya "entertainment"
        img      = "images/work/" + tumhari file ka naam
        full     = "images/work-full/" + wahi file ka naam
        note     = "noteGaming" / "noteFinance" /
                   "noteChallenge" / "noteStory" (ek chun lo)
      Example block:
        {
          title: "Meri Nayi Thumbnail",
          category: "finance",
          img: "images/work/meri-nayi-thumbnail.jpg",
          full: "images/work-full/meri-nayi-thumbnail.jpg",
          note: "noteFinance"
        },
   4. File save / commit karo. Bas — naya design website par
      sabse pehle, full colour me dikhega.
   Dhyaan: har block ke end me comma ( , ) zaroor rakho,
   aur naam hamesha "double quotes" ke andar rakho.
   ============================================================ */

var PROJECTS = [
  {
    title: "$1K to $1M",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-1k-to-1m.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-1k-to-1m.jpg",
    note: "noteFinance",
    shape: "wide"
  },
  {
    title: "Rolls-Royce Phantom — Poster",
    category: "entertainment",
    img: "images/work/ankit-opvs-poster-rolls-royce-phantom.jpg",
    full: "images/work-full/ankit-opvs-poster-rolls-royce-phantom.jpg",
    note: "noteStory",
    shape: "poster"
  },
  {
    title: "Solo 7 Kills — BGMI",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-bgmi-solo-kills.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-bgmi-solo-kills.jpg",
    note: "noteGaming"
  },
  {
    title: "Rs. 1 Into a Car",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-one-rupee-to-car.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-one-rupee-to-car.jpg",
    note: "noteFinance"
  },
  {
    title: "Glorious Comeback?",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-glorious-comeback.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-glorious-comeback.jpg",
    note: "noteStory"
  },
  {
    title: "Football Challenge",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-football-challenge.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-football-challenge.jpg",
    note: "noteChallenge"
  },
  {
    title: "15 Money Rules",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-money-rules.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-money-rules.jpg",
    note: "noteFinance"
  },
  {
    title: "On Top of a Train",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-train-challenge.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-train-challenge.jpg",
    note: "noteChallenge"
  },
  {
    title: "Gaming Setup in a Train",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-train-gaming-setup.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-train-gaming-setup.jpg",
    note: "noteGaming"
  },
  {
    title: "This Made Me Million",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-this-made-me-million.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-this-made-me-million.jpg",
    note: "noteFinance"
  },
  {
    title: "7h 19min vs 0h 4min",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-sleep-vs-camp.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-sleep-vs-camp.jpg",
    note: "noteChallenge"
  },
  {
    title: "Horror Game Night",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-horror-game.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-horror-game.jpg",
    note: "noteGaming"
  },
  {
    title: "Poker & Social Media",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-poker-social.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-poker-social.jpg",
    note: "noteStory"
  },
  {
    title: "His Channel Is Going to Be Deleted",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-channel-deleted.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-channel-deleted.jpg",
    note: "noteStory"
  },
  {
    title: "20 Money Mistakes",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-money-mistakes.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-money-mistakes.jpg",
    note: "noteFinance"
  }
];
