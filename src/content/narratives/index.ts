import { narrative as autonomousRobot } from './narratives/autonomous-robot';
import { narrative as companionRobot } from './narratives/companion-robot';
import { narrative as dataCool } from './narratives/data-cool';
import { narrative as forge } from './narratives/forge';
import { narrative as prosthetic } from './narratives/prosthetic';
import { narrative as recall } from './narratives/recall';
import { narrative as reunion } from './narratives/reunion';
import { narrative as shpeApp } from './narratives/shpe-app';
import { narrative as shpeWeb } from './narratives/shpe-web';
import { narrative as stressAnalysis } from './narratives/stress-analysis';
import { narrative as tyler } from './narratives/tyler';
import type { ProjectNarrative } from './project-narratives';

const all: Record<string, ProjectNarrative | null> = {
  tyler: tyler,
  'stress-analysis': stressAnalysis,
  prosthetic: prosthetic,
  'companion-robot': companionRobot,
  'shpe-app': shpeApp,
  'shpe-web': shpeWeb,
  'autonomous-robot': autonomousRobot,
  'data-cool': dataCool,
  forge: forge,
  reunion: reunion,
  recall: recall,
};

/** Long-form write-ups by project id; projects without one use their short fields. */
export function getNarrative(id: string): ProjectNarrative | undefined {
  return all[id] ?? undefined;
}
