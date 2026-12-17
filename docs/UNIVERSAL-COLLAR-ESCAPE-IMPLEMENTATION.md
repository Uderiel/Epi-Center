# Shared physical collar escape and NPC recovery

Approved on 5 December 2026. The owner accepted DC17 and then the full notice proposal (“Uh, yeah that works”). This implementation supersedes Priya's older hidden four-hour protest-removal decision for an animal she regards as her pet.

An awake,movable animal wearing a real collar can try slipping free. The native button or explicit physical action text uses the existing combat engine's d20 plus the current animal body's effective Reflexes against DC17. Natural20 succeeds,natural1 fails;each attempt takes one actual game minute. The roll is saved when the action begins and resolved once at its due minute. Moving to a different room/body interrupts it. Failed attempts retain the collar,tag and worn name. Successful attempts drop that same collar,with its same attached tag,at the actual current space;canonical form name,mastery and unrelated restraints do not change.

An animal can spend a separate minute nudging its actual nearby dropped collar beneath an authored,accessible sofa. It cannot invent furniture,reach through a closed kennel,hide a collar already held by an NPC or erase a completed notice. Receipts persist across reload and reject another player's replay. The collar object retains its source identity,holder or placement,including the actual kennel boundary where applicable. Older explicit room/outdoor placements are preserved rather than silently assigning the collar to its owner.

An awake NPC gets a notice check only on a real perceptual opportunity:1d20 plus its actual Intuition against DC15,at most once per five game minutes after the initial chance. Plain sight gives advantage,actual concealment disadvantage. A real equipped bell gives automatic detection of its actual local sound,or missing expected jingling while the animal is currently seen/heard moving. Ordinary stillness,remote movement,absence and sleep do not provide that automatic cue. No bell stock,price or item is generated.

After a successful notice,the NPC still needs to locate,reach and pick up the collar,and then reach the actual animal to refit it. Search uses real rooms and eligible spots without querying hidden coordinates as knowledge. Movement follows connected rooms and the existing actor travel controller;search,pickup,kennel opening and fitting consume separate action minutes. Returning to a noticed room does not reveal an item hidden there without searching. A closed actual kennel is not opened by the player's escape;an eligible present owner separately opens its real door before reaching inside. An NPC whose pet is no longer reachable keeps the actual collar rather than magically refitting it.

Priya's actual agreed/legacy pet classification requires her to keep that pet collared. Nadia's ordinary optional animal guest is not automatically adopted;actual native `petRole:'pet'` enables the same owner policy. No new acquisition/adoption route is authored. Fitted tags determine visible recognized names;unnoticed owners retain their last observed name/state until native notice succeeds. AI context is read-only,does not reveal hidden placement,and queued dialogue is invalidated by actual custody/notice changes.

## Entry points and persistence

- `rebuild/hub/collar-escape.js`:shared source registry,pending actions,rolls,notice,bell cues,physical custody/search/recovery and actor knowledge.
- `collar-escape-ui.js`:native animal buttons and explicit physical-action parser. `navigation-ui.js` inserts them into the shared room panel,including private homes. `index.html` advances the shared clock. No compelled English removal request or automatic NPC agreement is added.
- `priya-cat.js`,`priya.js`,`priya-daily.js`,`nadia-guests.js`,`nadia-daily.js`:actual existing consumer policy and actor action slots. `kibbles-form.js` preserves the actual pet-collar release guard while leaving a mere guest's prior rule intact.
- `pet-tag-names.js` remains the actual tag identity authority. The registry forwards every new source to it. `ai-context.js` applies owner awareness after generic body/name context and includes the collar signature in scene invalidation.
- Save state:`world.collarEscape.records` holds source collar IDs,current holder/placement,pending actions,notice history and search progress;`receipts` holds saved unique outcomes. Existing native collar/tag items remain the only physical inventory records.

## Future consumers

Every applicable future collar registers real callbacks for collar,form,owner,actor spaces,awake perception,pet classification,actual home/search geometry,movement,tag handling and physical reach. Missing callbacks/home space fail registration. Default clock processing inherits the same rolls,notice rules and action controller;`canAct` must use the NPC's actual action budget. Existing household routines use `nativeRoutine:true`,the shared `goal`,and one shared `npcStep` in their real clock. A registration test covers a new source without editing the shared engine. The shared room UI and worn-tag resolver require no per-source copy.

Future furniture,collars,adoption routes and bells still need actual authored items/capabilities;registration does not fabricate them or promise arbitrary private access. Current built-in hiding geometry is the real living-room sofa in each home. An inaccessible or unlocated item stays inaccessible/unlocated. No extra aggression,ownership penalties,breaking collars or surrender dialogue is introduced.

## Verification

Current final evidence is `work/collar-runtime/verification-summary.json`;a missing/failed summary means verification is unfinished. Native tests cover success/failure,natural rolls,time,body/room interruption,notice cadence,concealment,bells,actual search/movement/retrieval/refit,kennel boundaries,legacy physical placement,replay,canonical identity and a new registered source. Browser tests exercise actual desktop/phone buttons,private-home rendering,tag-name changes,owner knowledge,clock-driven search and separate fitting,reload and bell cues. Existing household,commerce,relationship,appearance,combat and routine regressions remain part of the bounded acceptance run. No paid provider calls,owner saves or publication.

Next existing boutique proposal remains PET-BOUTIQUE-HARNESS-PROPOSAL.md;its design/stock/integration are pending. Neither the entire boutique nor the full game is declared complete.
