import type { ProjectNarrative } from '../project-narratives';

export const narrative: ProjectNarrative = {
  summary:
    'I designed a 7-DOF animatronic head and neck for a shoulder-worn companion robot, sizing every load with hand calculations.',
  sections: [
    {
      title: 'The Challenge',
      paragraphs: [
        "This robot sits on the wearer's shoulder, so it has to be expressive enough to read as alive while staying light and gentle enough to carry against the body. That puts mass, torque, and bearing loads under tight limits. The project is at the prototype stage, and the design is the part that is done so far.",
      ],
    },
    {
      title: 'The Design',
      paragraphs: [
        'I modeled a head and neck with seven degrees of freedom (seven independent motions) in CAD. The neck has two axes. Pan runs through a preloaded tapered-roller bearing, driven directly by an MG996R servo, and tilt runs through a four-bar linkage. On top of that sits a 2-axis camera-eye gimbal with synchronized eyelids.',
      ],
    },
    {
      title: 'Sizing by Hand',
      paragraphs: [
        'Before anything gets printed, I wanted the numbers to say the neck would work. I set a 350 g budget for the head mass. The four-bar is 2:1, which holds the tilt torque to 20% of servo stall, under a design limit of 1/3. The pan bearing sees 1 N per roller. Keeping the servos well under their limits is what gives a body-worn mechanism room to spare.',
        'The outcome so far is a prototype-stage mechanism with loads sized against the servos with margin. It is still a prototype, so I will not claim more than that.',
      ],
    },
  ],
};
