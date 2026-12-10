const greeting = document.getElementById("greeting");
 
if (greeting) {
 
    const hour = new Date().getHours();
 
    if (hour < 12) {
        greeting.textContent =
            " Good morning! Need automotive service today?";
    }
    else if (hour < 18) {
        greeting.textContent =
            " Good afternoon! Let's get you scheduled!";
    }
    else {
        greeting.textContent =
            " Good evening! Schedule your repair today.";
    }
 
}


const testimonials = [
    {
        text: "He was able to do all 4 brakes and rotors in one afternoon, in my driveway! Fantastic worker, and I happily recommend him to anyone who needs some basic work or even some more complicated jobs done!",
        name: "Iryna A."
    },
    {
        text: "He replaced my rear shocks, and even was up until 1 in the morning making sure I was able to have my car back in a reasonable amount of time! Hard worker, and honest!",
        name: "Yuliya K."
    },
    {
        text: "He did a great job replacing my spark plugs at a reasonable price, and was very knowledgeable when I asked him questions!",
        name: "Colton A."
    },
    {
        text: "Alex was incredibly friendly and did great work at a fair price, and will be recommending to everyone I know!",
        name: "Jake D."
    },
    {
        text: "Alex, despite the weather, spent his entire day getting my water pump replaced on my Ford Ranger. He was able to complete the job for me at less than half the price of the local shops, and did it twice as fast!",
        name: "Riker G."
    },
    {
        text: "	Alex does great work! He replaced my brakes in a couple hours, and was very reasonable with his pricing. Will absolutely be returning whenever I need something done I can’t do myself!",
        name: "Kenneth M."
    }
];

const cards = document.querySelectorAll(".testimonial-card");


/* this section was written with AI with permission from Brother Thompson   |
                                                                            V   */

const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
const selected = shuffled.slice(0, cards.length);

cards.forEach((card, index) => {
    card.querySelector(".testimonial-text").textContent =
        selected[index].text;

    card.querySelector(".testimonial-name").textContent =
        selected[index].name;
});




