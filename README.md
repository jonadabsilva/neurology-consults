# Neurology consults

Thirteen consults, one chart each. Open the list, pick a patient, take the history, examine, order tests, read the scans, watch the differential move, and decide. Every case also has a teaching path of about 50 minutes with slides, votes and a quiz, for a conference room or for one person alone.

**Open it:** https://jonadabsilva.github.io/neurology-consults/

| Patient | Case | Called by | Minutes |
|---|---|---|---|
| Sofia Marchetti, 31 y | A seizure twelve days after the birth | Obstetrics | 47 |
| Ernesto Vidal, 67 y | Found at 6 a.m., not speaking | Emergency Medicine | 49 |
| Ruth Ann Delgado, 52 y | Seizure, sleeping it off | Emergency Medicine | 48 |
| Arthur Mensah, 68 y | Before the operation | Neurosurgery | 49 |
| Raymond Kowalczyk, 64 y | The fifth gram | Hospital Medicine | 48 |
| Aaliyah Brooks, 23 y | She isn’t herself | Psychiatry | 49 |
| George Whitfield, 66 y | He got lost in his own kitchen | Hospital Medicine | 50 |
| Priya Raman, 46 y | Two days of migraine | Emergency Medicine | 48 |
| Kenji Watanabe, 41 y | Legs like rubber | Emergency Medicine | 50 |
| Linda Cheng, 59 y | Still confused on day 3 of antibiotics | Hospital Medicine | 50 |
| Maya Lynn, 29 y | Double vision, worse looking left | Emergency Medicine | 49 |
| Harold Lindqvist, 71 y | Three spells, three clear scans | Hospital Medicine | 48 |
| Daniel Park, 61 y | The room won’t stop spinning | Emergency Medicine | 48 |

All patients are fictional. For education only, not for patient care. The probabilities in the reasoning panel are a teaching model and are not validated.

## How it is built

A static site without a build step: `index.html`, the engine in `engine/`, one folder per case in `cases/`. It also opens from a local folder. The scans are large and lie in two more repositories, [neurology-consults-scans-1](https://github.com/jonadabsilva/neurology-consults-scans-1) and [neurology-consults-scans-2](https://github.com/jonadabsilva/neurology-consults-scans-2).

## Images and data

Scans come from open datasets and were changed for teaching. Each case lists its sources on its last slide, and [CREDITS.md](CREDITS.md) lists all of them. Material derived from data under CC BY-NC-SA 4.0 is shared under the same license, for non-commercial use. Prices: Medicare fee schedules 2026 and Medicare claims data.

Jonadab dos Santos Silva, MD, PhD
