/* ============================================================
   NAYA PROJECT ADD KARNA HAI? Bas ye file edit karo.
   ------------------------------------------------------------
   1. Apni thumbnail image (1280 x 720 size best hai) ko
      images/work/ folder me daalo. File ka naam chhota rakho,
      jaise: meri-nayi-thumbnail.jpg  (space mat rakho)
   2. Agar badi full-size image bhi hai to wahi file
      images/work-full/ me bhi daal do. Nahi hai to dono
      jagah ek hi naam chalega — bas file dono folder me ho.
   3. Neeche ek purana block copy karo ( { se }, tak ),
      list ke SABSE UPAR paste karo, aur 4 cheezein badlo:
        title    = project ka naam
        category = "gaming" ya "finance" ya "entertainment"
        img      = images/work/ ke andar wali file ka naam
        full     = images/work-full/ ke andar wali file ka naam
        note     = "noteGaming" / "noteFinance" /
                   "noteChallenge" / "noteStory" (ek chun lo)
   4. File save karo. Bas — website par naya project
      sabse pehle dikhega. Design code chhune ki zaroorat nahi.
   Dhyaan: har block ke end me comma ( , ) zaroor rakho,
   aur naam hamesha "double quotes" ke andar rakho.
   ============================================================ */

var PROJECTS = [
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
    title: "This Made Me Millions",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-made-me-millions.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-made-me-millions.jpg",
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
