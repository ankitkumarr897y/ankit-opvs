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
    alt: "A man between a falling red chart marked $1K and a rising green chart marked $1M.",
    altHi: "एक आदमी, एक तरफ गिरता लाल चार्ट $1K और दूसरी तरफ बढ़ता हरा चार्ट $1M।",
    w: 15000, h: 10000,
    shape: "wide"
  },
  {
    title: "Rolls-Royce Phantom — Poster",
    category: "entertainment",
    img: "images/work/ankit-opvs-poster-rolls-royce-phantom.jpg",
    full: "images/work-full/ankit-opvs-poster-rolls-royce-phantom.jpg",
    note: "noteStory",
    alt: "White Rolls-Royce Phantom under a bold black headline on a monochrome car poster.",
    altHi: "सफ़ेद-काले कार पोस्टर पर बोल्ड काली हेडलाइन के नीचे सफ़ेद Rolls-Royce Phantom।",
    w: 1152, h: 1138,
    shape: "poster"
  },
  {
    title: "Solo 7 Kills — BGMI",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-bgmi-solo-kills.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-bgmi-solo-kills.jpg",
    note: "noteGaming",
    alt: "A player celebrating next to “Solo 7 Kills” and “Total 10 Kills” in a BGMI thumbnail.",
    altHi: "BGMI थंबनेल में “Solo 7 Kills” और “Total 10 Kills” के पास जश्न मनाता खिलाड़ी।",
    w: 800, h: 450
  },
  {
    title: "Rs. 1 Into a Car",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-one-rupee-to-car.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-one-rupee-to-car.jpg",
    note: "noteFinance",
    alt: "A man holding a one-rupee coin beside a red sports car and a property sign.",
    altHi: "लाल स्पोर्ट्स कार और प्रॉपर्टी बोर्ड के पास एक रुपये का सिक्का पकड़े आदमी।",
    w: 800, h: 450
  },
  {
    title: "Glorious Comeback?",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-glorious-comeback.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-glorious-comeback.jpg",
    note: "noteStory",
    alt: "Three portraits against a fiery backdrop with the question “Glorious Comeback?”",
    altHi: "आग जैसी पृष्ठभूमि पर तीन चेहरे और सवाल “Glorious Comeback?”",
    w: 800, h: 450
  },
  {
    title: "Football Challenge",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-football-challenge.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-football-challenge.jpg",
    note: "noteChallenge",
    alt: "Two football players diving for the ball on a floodlit pitch.",
    altHi: "फ़्लडलाइट वाले मैदान पर गेंद के लिए डाइव करते दो फ़ुटबॉल खिलाड़ी।",
    w: 800, h: 450
  },
  {
    title: "15 Money Rules",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-money-rules.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-money-rules.jpg",
    note: "noteFinance",
    alt: "A portrait beside a large 15 and the headline “Money Rules” with a Hindi label.",
    altHi: "बड़े 15 और हिंदी लेबल के साथ “Money Rules” हेडलाइन के पास एक चेहरा।",
    w: 800, h: 450
  },
  {
    title: "On Top of a Train",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-train-challenge.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-train-challenge.jpg",
    note: "noteChallenge",
    alt: "A man clinging to the roof of a moving train between two platforms.",
    altHi: "दो प्लेटफ़ॉर्म के बीच चलती ट्रेन की छत से लटका आदमी।",
    w: 800, h: 450
  },
  {
    title: "Gaming Setup in a Train",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-train-gaming-setup.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-train-gaming-setup.jpg",
    note: "noteGaming",
    alt: "A gamer with headphones and a controller beside a screen on a blue train.",
    altHi: "नीली ट्रेन में स्क्रीन के पास हेडफ़ोन और कंट्रोलर के साथ गेमर।",
    w: 800, h: 450
  },
  {
    title: "This Made Me Million",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-this-made-me-million.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-this-made-me-million.jpg",
    note: "noteFinance",
    alt: "A portrait beside a white text panel with “Million” highlighted in red.",
    altHi: "सफ़ेद टेक्स्ट पैनल के पास चेहरा, “Million” लाल रंग में हाइलाइट।",
    w: 5760, h: 3240
  },
  {
    title: "7h 19min vs 0h 4min",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-sleep-vs-camp.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-sleep-vs-camp.jpg",
    note: "noteChallenge",
    alt: "A late-night phone scene and an outdoor campsite labelled 7h 19min and 0h 4min.",
    altHi: "देर रात फ़ोन वाला दृश्य और बाहर कैम्पसाइट, लेबल 7h 19min और 0h 4min।",
    w: 800, h: 450
  },
  {
    title: "Horror Game Night",
    category: "gaming",
    img: "images/work/ankit-opvs-thumbnail-horror-game.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-horror-game.jpg",
    note: "noteGaming",
    alt: "A startled gamer in a yellow hoodie with a pig-headed monster behind him.",
    altHi: "पीली हुडी में डरा हुआ गेमर, पीछे सूअर के सिर वाला राक्षस।",
    w: 800, h: 450
  },
  {
    title: "Poker & Social Media",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-poker-social.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-poker-social.jpg",
    note: "noteStory",
    alt: "A man in a red jacket between stacks of poker chips and social media logos.",
    altHi: "पोकर चिप्स के ढेर और सोशल मीडिया लोगो के बीच लाल जैकेट में आदमी।",
    w: 800, h: 450
  },
  {
    title: "His Channel Is Going to Be Deleted",
    category: "entertainment",
    img: "images/work/ankit-opvs-thumbnail-channel-deleted.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-channel-deleted.jpg",
    note: "noteStory",
    alt: "Two worried faces in front of the word “Deleted” in a channel takedown story.",
    altHi: "चैनल बंद होने की कहानी में “Deleted” शब्द के सामने दो परेशान चेहरे।",
    w: 800, h: 450
  },
  {
    title: "20 Money Mistakes",
    category: "finance",
    img: "images/work/ankit-opvs-thumbnail-money-mistakes.jpg",
    full: "images/work-full/ankit-opvs-thumbnail-money-mistakes.jpg",
    note: "noteFinance",
    alt: "A man in blue beside the headline “20 Money Mistakes That Keep You Poor”.",
    altHi: "“20 Money Mistakes That Keep You Poor” हेडलाइन के पास नीले कपड़ों में आदमी।",
    w: 800, h: 450
  }
];
