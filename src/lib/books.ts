import { siteAssets } from "./site-assets";
import { newBookAmazonUrl } from "./amazon-links";

export type Book = {
  /** Anchor on /books.html; the original site's anchors are kept. */
  id: string;
  title: string;
  /** Short name shown under the cover in the shelf at the top of the page. */
  shortTitle: string;
  label?: string;
  subtitle?: string;
  cover: { src: string; width: number; height: number };
  paragraphs: readonly string[];
  /** YouTube video id. */
  trailer?: string;
  buyLinks: readonly { store: string; href: string }[];
};

export const books: readonly Book[] = [
  {
    id: "bankrupt",
    title: "The Bankrupt Wealthy State",
    shortTitle: "The Bankrupt Wealthy State",
    label: "NEW BOOK",
    subtitle: "Asset Alchemy, Zero Taxes. Volume II: Systemic Execution & Sovereign Registries",
    cover: { src: siteAssets.featuredBook, width: 849, height: 1041 },
    paragraphs: [
      "The era of the tax-and-spend bureaucrat is dead. The new fiscal alchemist is born.",
      "In The Bankrupt Wealthy State, pioneering thinker Dr. R. Durgadoss delivers a volley of path-breaking, out-of-the-box financial solutions engineered for modern states. This book provides a radical, technocratic blueprint to bypass structural deficits, outsmart Current Account Deficits (CAD), weather global oil shocks, and dismantle the toxic freebie mechanism altogether.",
      "By aggressively converting heavy infrastructure liabilities—across road, rail, power, space, and defense ministries—into high-yielding, fee-based corporate assets, governments can completely eliminate the need for tax hikes while expanding public welfare.",
      "Open these pages to experience the Midas touch of modern governance, and discover how smart states are building infinite public wealth on a foundation of zero taxes.",
    ],
    trailer: "D9kK5DwPBPI",
    buyLinks: [
      { store: "Buy Now on Amazon", href: newBookAmazonUrl },
      { store: "Barnes & Noble", href: "https://shop.barnesandnoble.com/products/9781917529495" },
    ],
  },
  {
    id: "brahmin",
    title: "The Brahmin Warrior",
    shortTitle: "The Brahmin Warrior",
    cover: { src: siteAssets.brahmin, width: 410, height: 569 },
    paragraphs: [
      "Will the ‘Brahmin Warrior’ avenge the humiliation of the Rajputs?",
      "Having defeated Rana Sanga and his Rajput army in the Battle of Khanwa, Babur descends upon Chanderi in January 1528. With only a few men to defend the fort, the Rajputs decide that the women would immolate themselves and save their honour, while the men would fight Babur’s forces till the last drop of their blood.",
      "Even as the women start jumping into the fire, Meera stays back. She has conceived after sixteen years. While her husband runs away to save himself, she is forced into slavery by her captors. Fortunately, she and her newborn son are rescued from the slave market by a Sufi ascetic, who hands them over to Abdul Gafoor, a Mughal commander. Meera and her son Aditya become a part of Gafoor’s family and he treats her like a sister.",
      "Aditya grows up to be a fierce Brahmin warrior, but gets labelled as mole of the Mughals. Now he must use every trick in the book to unmask his scheming enemies in this action-packed page-turner.",
    ],
    trailer: "AGw-nAFglx4",
    buyLinks: [
      { store: "Amazon", href: "https://amzn.to/32oMhYs" },
      { store: "Flipkart", href: "http://bit.ly/2nUX51G" },
    ],
  },
  {
    id: "conquest",
    title: "The Conquest of the East: Royal Crown Returns",
    shortTitle: "The Conquest of the East",
    cover: { src: siteAssets.conquest, width: 410, height: 569 },
    paragraphs: [
      "The Conquest of the East: Royal Crown Returns is an action-packed page-turner that is a befitting sequel to the bestselling book \"The Indus Challenge\".",
    ],
    trailer: "Zu0dFDmAECo",
    buyLinks: [
      { store: "Amazon", href: "https://www.amazon.in/Conquest-East-Royal-Crown-Returns/dp/9353332605/ref=asap_bc?ie=UTF8" },
      { store: "Flipkart", href: "https://www.flipkart.com/conquest-east-royal-crown-returns/p/itmfbccmhdhqaytd?pid=9789353332600&lid=LSTBOK9789353332600RHD5LY&marketplace=FLIPKART" },
      { store: "Snapdeal", href: "https://www.snapdeal.com/product/the-conquest-of-the-east/672966383639" },
    ],
  },
  {
    id: "indus",
    title: "The Indus Challenge",
    shortTitle: "The Indus Challenge",
    cover: { src: siteAssets.indus, width: 360, height: 525 },
    paragraphs: [
      "Humanity needs to be on the brink for the Nine Unknown Men to Reveal themselves and push us in the right direction. What was the origin of the Nine Unkown Men? How did they decode mysteries in the Chanakya era which even then were ancient? Read the mythological thriller “The Indus Challenge”",
    ],
    trailer: "AUAoPP8Wu0w",
    buyLinks: [
      { store: "Amazon", href: "https://www.amazon.in/dp/8129144980/ref=sr_1_1?ie=UTF8&qid=1482476392&sr=8-1&keywords=9788129144980" },
      { store: "Flipkart", href: "https://www.flipkart.com/the-indus-challenge/p/itmep8wffz2tdzrc?pid=9788129144980&srno=s_1_1&otracker=search&lid=LSTBOK97881291449808VYGMT&qH=3f5558acfc346ccf" },
      { store: "Snapdeal", href: "https://www.snapdeal.com/product/the-indus-challenge/678534314221#bcrumbSearch:9788129144980" },
    ],
  },
  {
    id: "shackles",
    title: "THE SHACKLES OF THE WARRIOR",
    shortTitle: "The Shackles of the Warrior",
    cover: { src: siteAssets.shackles, width: 360, height: 525 },
    paragraphs: [
      "A terrorist state strikes the world by planting viruses into the global computer systems from the satellite orbiting the earth. This act of cyber terrorism disrupts the air traffic systems, interferes with control system for water and electricity, blocks the commercial communications, crashes various network systems, gains access to secred military information and defaces various websites. The world is facing a chaotic situation. Shiv, the young celebrated NASA scientist destroys their moves and saves the earty from cyber attacks. To honor Shiv's extra-ordinary brave performance, a felicitation was held at Taj Palace Hotel, Mumbai on the fateful day of 26th November 2008. The cyber warrior, Shiv became a victim of the physical terrorists. He was lying in a state of coma in an ICU of a leading Hospital at Mumbai. His brain flashed several images.",
      "The images of war, weapons and weeping widows flashed on his mind. What has he, the famous NASA scientist to do with a warrior of the Era 3100 BC? The secrets buried in the silent chambers of his soul get unraveled here more.",
    ],
    trailer: "bSFsHxVSKMs",
    buyLinks: [
      { store: "Amazon", href: "https://www.amazon.in/The-Shackles-Warrior-Dr-Durgadoss/dp/8190267981" },
      { store: "Flipkart", href: "https://www.flipkart.com/shackles-warrior-english/p/itmdkghmt4ksakqg?pid=9788190267984&ref=L%3A-3994640543528828788&srno=p_1&query=shackles+of+warrior&otracker=from-search" },
      { store: "Amazon Kindle", href: "https://www.amazon.in/Shackles-Warrior-R-Durgadoss-ebook/dp/B075G1LLBW/ref=t%20mm_kin_swatch_0?_encoding=UTF8&qid=1505100694&sr=8-1-spell" },
    ],
  },
  {
    id: "tamil",
    title: "விதியின் சிறையில் மாவீரன் The Shackles of the Warrior",
    shortTitle: "விதியின் சிறையில் மாவீரன்",
    label: "Tamil BOOK",
    cover: { src: siteAssets.shacklesTamil, width: 319, height: 490 },
    paragraphs: [
      "The Shackles of the Warrior விதியின் சிறையில் மாவீரன்” of Dr.R.Durgadoss (Dr.DD). விதியின் சிறையில் மாவீரன் - இதோ உங்களோடு- எளிதில் வாங்க ஆன்லைன் - முகவரி இங்கே-.",
    ],
    buyLinks: [
      { store: "Amazon Kindle - eBook", href: "https://www.amazon.in/விதியின்-சிறையில்-Vidhiyin-Siraiyil-Maaveeran-ebook/dp/B07S1BWVWG/ref=tmm_kin_title_0?_encoding=UTF8&qid=&sr=" },
      { store: "Flipkart", href: "https://www.flipkart.com/vidhiyin-siraiyil-maaveeran/p/itmfghb5rktybmqx?pid=9789351350170" },
      { store: "Amazon - Printed Book", href: "https://www.amazon.in/dp/9351350177?ref=myi_title_dp" },
    ],
  },
  {
    id: "saint",
    title: "A SAINT IN THE BOARD ROOM",
    shortTitle: "A Saint in the Board Room",
    subtitle: "A FABLE THAT UNRAVELS THE SECRETS OF WINNING",
    cover: { src: siteAssets.saint, width: 360, height: 525 },
    paragraphs: [
      "A fable that will change your life! A book that will provide answers to many daunting questions in the minds of every business exective today. A book that exquisitely weaves in many short stories, real events of the business world, quotes and anecdotes.",
    ],
    trailer: "wR2bpf5zI88",
    buyLinks: [
      { store: "Amazon", href: "https://www.amazon.in/A-Saint-Boardroom-R-Durgadoss-ebook/dp/B006OS0ZCK" },
      { store: "Barnes & Noble", href: "https://www.barnesandnoble.com/w/a-saint-in-the-boardroom-r-durgadoss/1108050720" },
      { store: "Flipkart", href: "https://www.flipkart.com/saint-board-room-english/p/itmd4v8fphn8jfey?pid=9789322008031&ref=L%3A7383081702641781311&srno=p_1&query=a+saint+in+the+board+room&otracker=from-search" },
      { store: "Snapdeal", href: "https://www.snapdeal.com/product/a-saint-in-the-board/668328992669#bcrumbSearch:saint%20in%20the%20board%20room" },
    ],
  },
];
