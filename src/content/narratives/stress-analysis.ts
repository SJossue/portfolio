import type { ProjectNarrative } from '../project-narratives';

export const narrative: ProjectNarrative = {
  summary:
    'I ran finite element analysis on the 4130 steel roll cage and frame for Baja SAE at NJIT, then helped fabricate the 2026 car.',
  sections: [
    {
      title: 'The Challenge',
      paragraphs: [
        'Baja SAE at NJIT (Highlander Racing) builds an off-road car every year and takes it to competition. I joined on the mechanical design side, working on the chassis, for the 2025-26 season. My focus was the chassis structure: the roll cage and the 4130 steel spaceframe around the driver.',
        'The problem was weight. Earlier multi-axis impact models showed that the low-stress support tubing was over-engineered, which added curb weight the car did not need. The question was where material could actually come out without letting the structure fall below a 1.5× factor of safety (the ratio of what the structure can carry to what it is expected to see). I was responsible for the analysis. The frame already existed, so the work was to analyze and optimize it, not to design it from a blank page.',
      ],
    },
    {
      title: 'The Analysis',
      paragraphs: [
        'I took the CAD assemblies through more than 12 iterations of mechanical stress models. Each iteration mapped a different loading: torsion, side impact, and frontal collision. The impact cases I checked against were 15g front, 10g side, and 8g rear. A "g" case means the frame sees a load equal to that many times the car\'s weight, so a 15g frontal hit is a severe one.',
        'The method was the same every time. First, I ran the model and found the critical high-stress nodes, the joints where load concentrates. Then I mapped those against the low-stress tubing lengths, since those were the places where material could come out. Then I changed the tubing profiles and ran the cases again. Because the cases are checked together, removing material that helps one case cannot quietly hurt another.',
      ],
    },
    {
      title: 'The Results of the Roll Cage Study',
      paragraphs: [
        'The result was a 12% cut in chassis weight at a 1.5× factor of safety across the 15g front, 10g side, and 8g rear cases. Every tubing profile change traces back to the mapped stress data, so each one has a reason I can point to.',
      ],
    },
    {
      title: 'The Follow-On Static Study',
      paragraphs: [
        'Next, I ran a separate static FEA on the 4130 frame and the suspension tabs. It found a further 3.6 lb (4.35%) of low-stress tubing to remove. For the tabs, I refined the mesh so that the designs converged toward a 1.2 factor of safety. I then correlated the simulation against load-rig testing, which is the step that tells you whether the model describes the real part.',
      ],
    },
    {
      title: 'The Build',
      paragraphs: [
        'I also worked on the build. I laser-cut tubing on a fiber laser, prepared the edges, and TIG-welded suspension and mounting tabs onto the frame of the 2026 car. Welding the tabs I had analyzed made the analysis more honest: when you have to fabricate what you drew, you learn quickly which details are hard to build.',
        'The 2026 car completed a 4-hour mock endurance race with no critical failures, for the first time in 5 years. A lot of people worked on that car, and the chassis is one part of why it held together. Simulation told us where we could remove material. The race told us the car could take it.',
      ],
    },
  ],
};
