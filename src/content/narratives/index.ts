import type { ProjectNarrative } from '../project-narratives';
import { narrative as autonomousRobot } from './autonomous-robot';
import { narrative as companionRobot } from './companion-robot';
import { narrative as dataCool } from './data-cool';
import { narrative as forge } from './forge';
import { narrative as prosthetic } from './prosthetic';
import { narrative as recall } from './recall';
import { narrative as reunion } from './reunion';
import { narrative as shpeApp } from './shpe-app';
import { narrative as shpeWeb } from './shpe-web';
import { narrative as stressAnalysis } from './stress-analysis';
import { narrative as tyler } from './tyler';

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
