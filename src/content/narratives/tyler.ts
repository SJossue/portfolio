import type { ProjectNarrative } from '../project-narratives';

export const narrative: ProjectNarrative = {
  summary:
    "I designed the chassis base and interchangeable end-effectors for Tyler, Human Friendly Robotics' autonomous floor-tiling robot, as a mechanical design intern.",
  sections: [
    {
      title: 'The Challenge',
      paragraphs: [
        "Human Friendly Robotics builds purpose-built robots for individual construction trades, and Tyler is the one that sets flooring. Commercial flooring installation is skilled, physically taxing labor that doesn't scale, and a robot that wants to do it has to place material to within a millimeter. If it can't pass a real inspection, it is only a demo.",
        'I joined as a Mechanical Design Engineer Intern from March to June 2026. Tyler is a 50 lb mobile robot that places tile, LVT (luxury vinyl tile), and VCT (vinyl composition tile) at about 100 sq ft/hr, and the system target is a placement tolerance of ±1mm. My scope was the mechanical side: the chassis base and the end-effectors that pick up and place the material.',
      ],
    },
    {
      title: 'The Chassis Base',
      paragraphs: [
        'I began by thinking through where the robot has to go and who has to carry it. I designed the base in Autodesk Fusion at 912 × 728 × 145 mm, sized around three things: standard doorways, the center of mass, and clearance for the wheel assemblies.',
      ],
    },
    {
      title: 'The End-Effectors',
      paragraphs: [
        'Tyler handles more than one material, so I engineered the end-effectors to be interchangeable. For LVT and VCT, I designed a three-pad vacuum gripper driven by Hitec HLS12 linear servos. The pads touch down in a staggered order, which pushes air out instead of trapping it under the tile. For 305 × 305 mm carpet tile, I designed a hook-and-loop pad.',
        'The tool-change interface was the part I was most careful with. A cantilevered end-effector flexes, and any flex shows up directly at the tile, so I put the latches where a moment balance of the cantilevered load said they should go. A rabbeted lip locates the end-effector on its own, so no one has to align it by eye. The result swapped 8 screws for 2 quick-release latches, which makes changing tools a quick job on a jobsite, with flex held low enough to protect the ±1mm placement spec.',
      ],
    },
    {
      title: 'Tolerance and Serviceability',
      paragraphs: [
        'Tolerance stacks compound fast across a chassis-to-end-effector interface. Small errors in the base, the lip, and the latch position add up before the tile ever touches the floor. So I treated ±1mm as a constraint on the whole system instead of a spec for any one part, and I used GD&T and tolerance analysis on the interface features.',
        "Serviceability got the same attention. The PETG side panel was too big for the printer's build volume, so I split it into two four-screw panels. Splitting it also sped up service. The two panels meet at a rabbet seam with a gasket, which damps vibration. A mechanism that works on a bench is a different design from one that survives a real jobsite, and I treated field service as a requirement from the start.",
      ],
    },
    {
      title: 'The Results',
      paragraphs: [
        'Tyler shipped. It installed flooring at 100 sq ft/hr in a live deployment at Plaza Las Américas in San Juan, Puerto Rico, holding tolerance across real, imperfect subfloor conditions. The split-panel design paid off during that deployment: the team was able to make an on-site wire repair without tearing the robot apart.',
        'I worked on the mechanical design, and the system result belongs to the whole team. The biggest lesson was that a tight spec lives or dies at the interfaces, and that designing for the people who will service the robot is part of designing the robot.',
      ],
    },
  ],
};
