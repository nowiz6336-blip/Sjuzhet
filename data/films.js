// 영화 데이터 통합 export.
// 새 영화 추가 절차:
//   1. ./xxx.js 작성 (기존 파일 참고)
//   2. 아래 import + films 배열에 추가

import { pulpFiction }     from './pulp-fiction.js?v=v6-0010';
import { memento }         from './memento.js?v=v6-0010';
import { peppermintCandy } from './peppermint-candy.js?v=v6-0010';
import { jeanneDielman }   from './jeanne-dielman.js?v=v6-0010';
import { forrestGump }     from './forrest-gump.js?v=v6-0010';
import { citizenKane }     from './citizen-kane.js?v=v6-0010';
import { rashomon }        from './rashomon.js?v=v6-0010';
import { eternalSunshine } from './eternal-sunshine.js?v=v6-0010';
import { twentyOneGrams }  from './21-grams.js?v=v6-0010';
import { irreversible }    from './irreversible.js?v=v6-0010';
import { runLolaRun }      from './run-lola-run.js?v=v6-0010';
import { annieHall }       from './annie-hall.js?v=v6-0010';
import { godfather2 }      from './godfather-2.js?v=v6-0010';
import { mulhollandDrive } from './mulholland-drive.js?v=v6-0010';
import { oldboy }          from './oldboy.js?v=v6-0010';
import { inception }       from './inception.js?v=v6-0010';
import { boyhood }         from './boyhood.js?v=v6-0010';
import { tenet }           from './tenet.js?v=v6-0010';
import { laJetee }         from './la-jetee.js?v=v6-0010';
import { arrival }         from './arrival.js?v=v6-0010';

// ── 21~100: placeholder (id/title 만 있는 빈 영화) ──
import { sinCity } from './sin-city.js?v=v6-0010';
import { babel } from './babel.js?v=v6-0010';
import { amoresPerros } from './amores-perros.js?v=v6-0010';
import { magnolia } from './magnolia.js?v=v6-0010';
import { shortCuts } from './short-cuts.js?v=v6-0010';
import { crash } from './crash.js?v=v6-0010';
import { cloudAtlas } from './cloud-atlas.js?v=v6-0010';
import { hero } from './hero.js?v=v6-0010';
import { usualSuspects } from './usual-suspects.js?v=v6-0010';
import { vantagePoint } from './vantage-point.js?v=v6-0010';
import { mysteryTrain } from './mystery-train.js?v=v6-0010';
import { nightOnEarth } from './night-on-earth.js?v=v6-0010';
import { treeOfLife } from './tree-of-life.js?v=v6-0010';
import { threeColorsBlue } from './three-colors-blue.js?v=v6-0010';
import { threeColorsWhite } from './three-colors-white.js?v=v6-0010';
import { threeColorsRed } from './three-colors-red.js?v=v6-0010';
import { hiroshimaMonAmour } from './hiroshima-mon-amour.js?v=v6-0010';
import { marienbad } from './marienbad.js?v=v6-0010';
import { wildStrawberries } from './wild-strawberries.js?v=v6-0010';
import { mirror } from './mirror.js?v=v6-0010';
import { eightAndAHalf } from './eight-and-a-half.js?v=v6-0010';
import { persona } from './persona.js?v=v6-0010';
import { conformist } from './conformist.js?v=v6-0010';
import { onceUponATimeInAmerica } from './once-upon-a-time-in-america.js?v=v6-0010';
import { goodfellas } from './goodfellas.js?v=v6-0010';
import { englishPatient } from './english-patient.js?v=v6-0010';
import { atonement } from './atonement.js?v=v6-0010';
import { theHours } from './the-hours.js?v=v6-0010';
import { slumdogMillionaire } from './slumdog-millionaire.js?v=v6-0010';
import { americanBeauty } from './american-beauty.js?v=v6-0010';
import { madisonCounty } from './madison-county.js?v=v6-0010';
import { titanic } from './titanic.js?v=v6-0010';
import { savingPrivateRyan } from './saving-private-ryan.js?v=v6-0010';
import { groundhogDay } from './groundhog-day.js?v=v6-0010';
import { edgeOfTomorrow } from './edge-of-tomorrow.js?v=v6-0010';
import { sourceCode } from './source-code.js?v=v6-0010';
import { twelveMonkeys } from './twelve-monkeys.js?v=v6-0010';
import { looper } from './looper.js?v=v6-0010';
import { primer } from './primer.js?v=v6-0010';
import { predestination } from './predestination.js?v=v6-0010';
import { triangle } from './triangle.js?v=v6-0010';
import { donnieDarko } from './donnie-darko.js?v=v6-0010';
import { slidingDoors } from './sliding-doors.js?v=v6-0010';
import { coherence } from './coherence.js?v=v6-0010';
import { mrNobody } from './mr-nobody.js?v=v6-0010';
import { butterflyEffect } from './butterfly-effect.js?v=v6-0010';
import { aboutTime } from './about-time.js?v=v6-0010';
import { interstellar } from './interstellar.js?v=v6-0010';
import { timecrimes } from './timecrimes.js?v=v6-0010';
import { lostHighway } from './lost-highway.js?v=v6-0010';
import { inlandEmpire } from './inland-empire.js?v=v6-0010';
import { twinPeaksFireWalk } from './twin-peaks-fire-walk.js?v=v6-0010';
import { blackSwan } from './black-swan.js?v=v6-0010';
import { machinist } from './machinist.js?v=v6-0010';
import { shutterIsland } from './shutter-island.js?v=v6-0010';
import { fightClub } from './fight-club.js?v=v6-0010';
import { sixthSense } from './sixth-sense.js?v=v6-0010';
import { vertigo } from './vertigo.js?v=v6-0010';
import { spaceOdyssey2001 } from './space-odyssey-2001.js?v=v6-0010';
import { apocalypseNow } from './apocalypse-now.js?v=v6-0010';
import { laDolceVita } from './la-dolce-vita.js?v=v6-0010';
import { stalker } from './stalker.js?v=v6-0010';
import { solaris } from './solaris.js?v=v6-0010';
import { memoriesOfMurder } from './memories-of-murder.js?v=v6-0010';
import { parasite } from './parasite.js?v=v6-0010';
import { mother2009 } from './mother-2009.js?v=v6-0010';
import { burning } from './burning.js?v=v6-0010';
import { poetry } from './poetry.js?v=v6-0010';
import { secretSunshine } from './secret-sunshine.js?v=v6-0010';
import { ladyVengeance } from './lady-vengeance.js?v=v6-0010';
import { mrVengeance } from './mr-vengeance.js?v=v6-0010';
import { handmaiden } from './handmaiden.js?v=v6-0010';
import { decisionToLeave } from './decision-to-leave.js?v=v6-0010';
import { tokyoStory } from './tokyo-story.js?v=v6-0010';
import { sevenSamurai } from './seven-samurai.js?v=v6-0010';
import { godfather } from './godfather.js?v=v6-0010';
import { reservoirDogs } from './reservoir-dogs.js?v=v6-0010';
import { killBill1 } from './kill-bill-1.js?v=v6-0010';
import { killBill2 } from './kill-bill-2.js?v=v6-0010';
import { ingloriousBasterds } from './inglourious-basterds.js?v=v6-0010';

export const films = [
  pulpFiction,
  memento,
  peppermintCandy,
  jeanneDielman,
  forrestGump,
  citizenKane,
  rashomon,
  eternalSunshine,
  twentyOneGrams,
  irreversible,
  runLolaRun,
  annieHall,
  godfather2,
  mulhollandDrive,
  oldboy,
  inception,
  boyhood,
  tenet,
  laJetee,
  arrival,
  sinCity,
  babel,
  amoresPerros,
  magnolia,
  shortCuts,
  crash,
  cloudAtlas,
  hero,
  usualSuspects,
  vantagePoint,
  mysteryTrain,
  nightOnEarth,
  treeOfLife,
  threeColorsBlue,
  threeColorsWhite,
  threeColorsRed,
  hiroshimaMonAmour,
  marienbad,
  wildStrawberries,
  mirror,
  eightAndAHalf,
  persona,
  conformist,
  onceUponATimeInAmerica,
  goodfellas,
  englishPatient,
  atonement,
  theHours,
  slumdogMillionaire,
  americanBeauty,
  madisonCounty,
  titanic,
  savingPrivateRyan,
  groundhogDay,
  edgeOfTomorrow,
  sourceCode,
  twelveMonkeys,
  looper,
  primer,
  predestination,
  triangle,
  donnieDarko,
  slidingDoors,
  coherence,
  mrNobody,
  butterflyEffect,
  aboutTime,
  interstellar,
  timecrimes,
  lostHighway,
  inlandEmpire,
  twinPeaksFireWalk,
  blackSwan,
  machinist,
  shutterIsland,
  fightClub,
  sixthSense,
  vertigo,
  spaceOdyssey2001,
  apocalypseNow,
  laDolceVita,
  stalker,
  solaris,
  memoriesOfMurder,
  parasite,
  mother2009,
  burning,
  poetry,
  secretSunshine,
  ladyVengeance,
  mrVengeance,
  handmaiden,
  decisionToLeave,
  tokyoStory,
  sevenSamurai,
  godfather,
  reservoirDogs,
  killBill1,
  killBill2,
  ingloriousBasterds,
];

export const filmsById = Object.fromEntries(films.map(f => [f.id, f]));
