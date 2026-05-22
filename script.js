// Central Data Bank for your letters
const messageData = {
  mainHero: {
    title: "To my Dearest, Andrea Alhian Berber",
    message: "Good morning, good afternoon, and good evening my love. Whatever day or time you’re reading this, hi!<br><br>" +
             "First, in the order of the rows I set in this website: <strong>I am sorry.</strong> We’ve been through a lot, mostly my fault I admit. I’m sorry for not being okay, for being confusing, for shouting, being cold, and being distant. I admit it’s hard to adjust with what has happened with us. I’m sorry for letting the resentment get the best of me and letting it affect how I treat you as my girlfriend.<br><br>" +
             "Second, I wanna say <strong>Thank you.</strong> Thank you for being here for me my love, for believing in me, in what I can do, for staying by my side for better or for worse, and for seeing the good in me everyday. Thank you for being my home in this stressful and toxic environment. Thank you for being my voice of reason in my unreasonable expectations and rants. Thank you for reminding me that life is worth living... because seeing that beautiful smile of yours always makes me feel like life is worth it.<br><br>" +
             "Lastly, I wanna say <strong>I love you.</strong> Not just the superficial things I want, but <em>you</em>. All of you—may it be your faults, your scars, your trauma, and your toxic traits as well. I see you for who you are and will always see the good in you everyday. I love you and will always remind you that while I am alive, there’s gonna be someone out here rooting, cheering, and shouting for your name everyday. I love you, and I’ll tell you everyday that I love you... that I love your beautiful eyes, your soft lips, your gentle touch, and your scent that’s specifically yours. I love all of you, my love. Always will, until my last breath on earth.<br><br>" +
             "<span style='display: block; text-align: right; font-style: italic; margin-top: 20px;'>With Love,<br>A. Mago</span>",
    img: "PHOTOS/HERO.jpeg"
  },
  sorry: [
    { title: "Sorry For Shouting", message: "I&#39;m sorry for sometimes shouting, for letting my emotions get the best of me. For not controlling the impulse of raising my voice just because I want to be heard.", img: "PHOTOS2/sorry1.jpeg" },
    { title: "Sorry For Not saying I love you and I miss you as much ", message: "i&#39;m sorry for not saying i love you and i miss you as much for not being as clingy and as affectionate as I was before. for not showing and being vocal about how much i love you and miss you everyday", img: "PHOTOS2/sorry2.jpeg" },
    { title: "Sorry For Doubting", message: "I'm sorry for doubting you and your love for me, for letting the resentment and past issues of us affect how we are now and how we are with each other", img: "PHOTOS2/sorry3.jpeg" },
    { title: "Sorry For Cheating", message: "I&#39;m sorry that I hurt and embarass what you felt about me because of my cheating. There's no Justification with what I did and i hope someday i can show you that there's no other girl that can ever recieve or feel how much i love you", img: "PHOTOS2/sorry4.jpeg" },
    { title: "Sorry For Pushing You Away", message: "Write what you want to say sorry for here.", img: "PHOTOS2/sorry5.jpeg" }
  ],
  thankyou: [
    { title: "Thank You For Being more Affectionate", message: "Thank you for showing me how much you love and care for me, It means a lot to me ", img: "PHOTOS2/thankyou1.jpeg" },
    { title: "Thank You For talking to me", message: "Thank you for being honest with me when it comes down to properly talking and fixing our issues. For properly talking to me about how you feel and where you stand with our relationship", img: "PHOTOS2/thankyou2.jpeg" },
    { title: "Thank You For staying", message: "thank you for always being there for me especially in the most depressing moments. I appreciate how much you remind me na you're my kakampi in everything for better or for worse", img: "PHOTOS2/thankyou3.jpeg" },
    { title: "Thank You For seeing the good in me", message: "thank you for seeing the good in me even if i don&#39;t see it myself for being my light and my home.", img: "PHOTOS2/thankyou4.jpeg" },
    { title: "Thank You For your smile", message: "Thank you for smiling for me on my lowest days, I appreciate you trying to cheer me up and show me a better way of going through these storms.", img: "PHOTOS2/thankyou5.jpeg" },
    { title: "Thank You For putting in effort", message: "I see your efforts my love, big and small. Thank you for putting in effort just to make me feel loved and respected in our relationship. ", img: "PHOTOS2/thankyou6.jpeg" },
    { title: "Thank You For Welcoming me", message: "Thank you for always welcoming me, may it be in your house, your life, in your deepest secrets, in your bad sides. I love you and everything about you and i thank you for making me see who you really are", img: "PHOTOS2/thankyou7.jpeg" },
    { title: "Thank You For Pulling me back", message: "Thank you for being my anchor, the anchor that reminds me that my life is worth living, and it is since I see you smile laugh and giggle everyday.", img: "PHOTOS2/thankyou8.jpeg" }
  ],
  iloveyour: [
    { title: "I Love Your...", message: "I love how much your eyes shrink whenever your smile", img: "PHOTOS2/ily1.jpeg" },
    { title: "I Love Your...", message: "i love seeing you smile", img: "PHOTOS2/ily2.jpeg" },
    { title: "I Love Your...", message: "i love your obnoxious crazy girly laugh", img: "PHOTOS2/ily3.jpeg" },
    { title: "I Love Your...", message: "i love your kilikili especially when you don&#39;t shavee", img: "PHOTOS2/ily4.jpeg" },
    { title: "I Love Your...", message: "i love your random i miss you and i love you in the middle of the day", img: "PHOTOS2/ily5.jpeg" },
    { title: "I Love Your...", message: "i love how easy it is to tickle youu, literally sliding my nails all over you tickles the heck out of you", img: "PHOTOS2/ily6.jpeg" },
    { title: "I Love Your...", message: "i love your how sexy you are and how much you get me hard", img: "PHOTOS2/ily7.jpeg" },
    { title: "I Love Your...", message: "i love how much you hug me all the time even ", img: "PHOTOS2/ily8.jpeg" },
    { title: "I Love Your...", message: "i love how much you do your best to tell me how much i mean to you", img: "PHOTOS2/ily9.jpeg" },
    { title: "I Love Your...", message: "i love your random tantrums and crashout when your sad or craving", img: "PHOTOS2/ily10.jpeg" }
  ]
};

// DOM Modal Elements Cache
const modalEl = document.getElementById('customModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalImg = document.getElementById('modalImg');

// Function to handle the Hero Main Banner Clicks
function openHeroModal() {
  const data = messageData.mainHero;
  modalTitle.textContent = data.title;
  modalMessage.innerHTML = data.message;
  modalImg.src = data.img;
  modalEl.classList.add('active');
}

// Function to handle Card row item Clicks
function openModal(category, index) {
  const dataItem = messageData[category] && messageData[category][index];
  if (dataItem) {
    modalTitle.textContent = dataItem.title;
    modalMessage.innerHTML = dataItem.message;
    modalImg.src = dataItem.img;
    modalEl.classList.add('active');
  }
}

// Function to close Modal Overlay windows securely
function closeModal(event, forced = false) {
  if (forced || (event && event.target === modalEl)) {
    modalEl.classList.remove('active');
  }
}

// Automatically load images and custom titles onto the main page cards on startup
document.addEventListener("DOMContentLoaded", () => {
  const sorryCards = document.querySelectorAll('.row:nth-of-type(1) .card');
  sorryCards.forEach((card, index) => {
    const data = messageData.sorry[index];
    if (data) {
      card.style.backgroundImage = `url('${data.img}')`;
      const overlayText = card.querySelector('.card-overlay span');
      if (overlayText) overlayText.textContent = data.title;
    }
  });

  const thankYouCards = document.querySelectorAll('.row:nth-of-type(2) .card');
  thankYouCards.forEach((card, index) => {
    const data = messageData.thankyou[index];
    if (data) {
      card.style.backgroundImage = `url('${data.img}')`;
      const overlayText = card.querySelector('.card-overlay span');
      if (overlayText) overlayText.textContent = data.title;
    }
  });

  const loveCards = document.querySelectorAll('.row:nth-of-type(3) .card');
  loveCards.forEach((card, index) => {
    const data = messageData.iloveyour[index];
    if (data) {
      card.style.backgroundImage = `url('${data.img}')`;
      const overlayText = card.querySelector('.card-overlay span');
      if (overlayText) overlayText.textContent = `Love #${index + 1}`;
    }
  });
});
