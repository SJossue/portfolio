import type { ProjectNarrative } from '../project-narratives';

export const narrative: ProjectNarrative = {
  summary:
    'I designed and built a low-cost, 3D-printed hand prosthetic that a single linear actuator drives into a fist, as a design project at NJIT.',
  sections: [
    {
      title: 'The Challenge',
      paragraphs: [
        'People with missing hands or arms look for prosthetics that can help them in daily life, and they often run into price and reliability problems. Advanced prosthetics are expensive and can be unreliable, which puts even a functional grip out of reach for people who just need to grab and carry everyday objects.',
        'I set out to make a hand that makes a fist, because a fist is enough to grip an object, push a door open, and handle basic everyday tasks. The target was a working prototype for $100-$120, and the report sets a weight target of about 5 lb for the whole device, since a prosthetic that is heavy and uncomfortable does not get worn. I ran this as a design project in the Department of Mechanical & Industrial Engineering at NJIT, from September to November 2024. The report is written in my voice, and the full design report is linked on this page.',
      ],
    },
    {
      title: 'The Design',
      paragraphs: [
        'My first concept was an elbow-driven prosthetic. I changed course to a linear actuator, which pulls a fishing line that runs through the palm and fingers. When the actuator runs, it creates tension and the fingers contract into a fist. Rubber bands act as return springs, so the fingers open again when the tension is released. The fishing line I used is rated to hold up to 40 lb, which is far more than the device needs.',
        'The device has a palm, five metacarpals, five phalanges, and a forearm cuff that holds the actuator and gives the wearer a place to insert their limb. I modeled everything in CAD and exported each part as an STL file. The big idea behind the layout is that the palm supports the fingers while the fingers pivot freely, and the two have to fit with almost no room for error. They need to fit well enough to stay aligned and loose enough that they do not rub.',
      ],
    },
    {
      title: 'Material and Fastener Selection',
      paragraphs: [
        "I printed the palm, metacarpals, phalanges, forearm cuff, and pins in PLA at NJIT's Makerspace on an Ultimaker 3. The palm is the foundation, since it carries the fingers, the forearm, and the actuator, so it needed a higher infill density than the cuff, which has to be more flexible for molding.",
        'I chose fasteners by load. At the finger joints, where loads are light, I used custom 3D-printed PLA pins. Where the palm joins the metacarpals, most of the weight lands on the palm, so I used wooden dowel pins, which are more durable than printed ones. Between the palm and the forearm cuff, the connection has to hold the palm, the fingers, and the actuator, so I used metal button head hex-drive bolts and hex nuts. The actuator is powered by a TalentCell 12V lithium-ion power bank through a rocker switch, and most of the cost is the actuator itself.',
      ],
    },
    {
      title: 'Testing and Iteration',
      paragraphs: [
        'The first print taught me the most. As soon as I assembled it, I could see that the top of the palm, where each finger sits, had a rectangular slot that clashed with the round geometry of the metacarpals. The finger hit the top of the slot and could not close all the way. I redrew the top of the slot as a rounded profile, and in the second evaluation the fingers pivoted freely enough to close into a full fist.',
        'My second change was to remove a whole part. The original design had a hand, a forearm, and an elbow cuff, and together they were too heavy for someone to wear. I dropped the separate forearm and turned the elbow cuff into the forearm cuff. Removing a part helped usability more than any material tweak would have.',
      ],
    },
    {
      title: 'The Results',
      paragraphs: [
        "The result is a working tendon-driven prosthetic, built from about $100 in parts, that closes into a fist to grip and carry objects. It is a prototype, and the report is honest about what is still missing. The battery currently lives in the wearer's pocket, which can lead to disconnections, so the cuff needs a place for it or a smaller power source. Grip pads on the palm and fingertips would let it hold something like a water bottle without squeezing hard, and cutting weight further would help the wearer most.",
        'I built this with Krishna, Lucas, and Erick. The main lessons were that geometry is function, since one rectangular slot capped the whole range of motion, and that you should simplify before you optimize. The 19-page design report has the CAD models, drawings, print previews, and testing photos.',
      ],
    },
  ],
};
