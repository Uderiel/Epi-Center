# Universal named NPC appearance access — approved5December2026

Owner approved making appearance easy to locate for applicable existing/future independent NPCs,then explicitly required **Look at Sal**,**Look at Charity**,**Look at Tits**,and the corresponding actual character name. Do not use a generic “Look at NPC” label. Sal’s generated `assets/character-art-review/sal-v1.png` is accepted exactly as shown,including the depicted legs;do not regenerate it or change his authored anatomy to justify the image.

## One existing UI convention,shared implementation

`npc-appearance-access.js` resolves approved public appearance and portrait sources for visible independent NPCs. `npc-appearance-access-ui.js` supplies one `npcAppearanceLookButton(id)` and one drawer renderer. Selecting an actual visible NPC in the existing communication field exposes the named control immediately beside the recipient selection. Existing location panels use the same portrait/details renderer;the boutique uses the same named button and opens the same drawer. No new gallery,phone,inventory item,purchase or game-time cost is required.

The existing Richard,Daniel,Priya,Nadia,Charity,Tits,Sal and Repository specialist location images delegate to the shared renderer. Existing approved portrait bytes are retained. Sal is exactly1100×733with matching display attributes,full width,automatic height,no max-height/pillarboxing. Old portrait-format reference assets keep their actual1024×1536ratio;this does not crop or repaint older full-body images. New assets still follow ARTWORK-STANDARD.md.

## Current and future actors

Every future independently registered scene NPC automatically receives the communication control when selected and actually visible. There is no per-NPC communication UI switch or requirement to add another Sal-only renderer. Existing approved public catalogues are reused. A native actor registration can supply the existing public facts as `publicAppearance`,`portrait` and optional `portraitSize` metadata;the scene registry forwards those public fields. A future location panel uses `npcAppearanceLookButton(id)` and the same shared renderer.

Forms and explicitly tagged form-derived actors are excluded,including Erin’s NPC-form;their existing form/appearance paths remain. Future form actors must identify themselves with `kind:'form'` or `formDerived:true`. Eve keeps her existing remote-avatar reference panel;the named local look control is additionally available when her actual projection policy permits a visible local projection.

Visibility uses the shared scene controller. Moving away,changing rooms,travelling or hiding the actor removes access and closes an open stale appearance drawer. No remote inspection,private biography,hidden identity,concealed genital anatomy or scent/physiology is extracted from an AI dossier. Unknown public details or missing approved art are stated as unrecorded;the control does not fabricate them. Registered actors without detailed art still inherit the control.

## Evidence and boundaries

Current actual source-stable result:`work/npc-appearance-access/verification-summary.json`. Native tests cover accepted-image hashes,the shared renderer,actual visibility,form exclusion,automatic future actors,public-only metadata and actual names. Real isolated desktop/phone browser tests exercise communication and location buttons,loaded dimensions/image hashes,reloads,Charity/Tits,an additional future NPC outside a shop,and form exclusion. No owner saves or paid model requests.

**Deferred:** cellphone design/manufacture/default distribution belongs to the future facility the owner described. Do not start it during this task. Sal’s wholeNPC/boutique/home/venue services are not declared complete by portrait access. Next already-approved work is universal business-delivery fees and next-day restocking,whose earlier unsupported completion claims remain withdrawn.
