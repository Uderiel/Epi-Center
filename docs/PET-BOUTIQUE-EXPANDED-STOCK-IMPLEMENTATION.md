# Pet Boutique expanded stock,care and enrichment

Current owner approvals supersede the proposal-only status. All changes are local and unpublished. This component adds148catalogue variants and shared actual-use contracts;it does not finish the entire boutique,staff templates,boarding,grooming services or new animal acquisition.

## Approved prices and catalogue

The approved expanded-stock price/quantity sheet remains in PET-BOUTIQUE-EXPANDED-STOCK-PROPOSAL.md. WOOFY dog food is15gold/10one-cup servings,30/25,60/55;default morning/evening meals use two cups daily. Other species have their own portion measures/diets. Latest owner adds premium versions of every food at exactly double standard price with unchanged contents;premium canine/feline complete food is soft food,served from a bowl with appropriate storage. It is not compatible with the dry-food hopper. Existing paid receipts and legacy household supplies are preserved.

`pet-catalogue.js` holds the shared food,toy,care,accessory,dispenser and housing records. `pet-boutique-retail.js` extends the existing player and actual-NPC sale,real wallet/till/receipt,identified item and finite stock. Shared threshold5/target50,next-day receiving and small/standard/bulky packing apply. Catalogue selection is category → type → food quality → size/model → actual item/quote/payment,with one-level Back and root navigation. Owned supplies use the same hierarchy. No148-button item wall is rendered.

## Actual items and physical use

`pet-supplies.js` keeps identified paid packages,finite portions/care applications,ownership,carrying,actual placement and household storage. Buying does not fit,place,fill or consume. Loading moves real contents from an actual reachable owned package;excess stays in the bag. Appropriate bowls/tools/wash fixtures and species/body access constrain care. Animal bodies cannot operate human-hand refill/care controls. Actual ordinary collars use registered source/handler/size checks;exchange cannot silently destroy an old tag or accessories. Ordinary leads reuse the shared physical clip/hold/route controller,without electronic pairing or extra escape difficulty. Existing named tags,PIN clasp,smart leash and receiver retain their separate contracts.

Household pet supplies use the existing `household-groceries` ledger and shared pickup/normal/instant delivery lifecycle,not another independent refill ledger. Paid delivered packages remain unusable until authorized actual put-away. `pet-supply` lines become actual stored packages once,with actual bag/receipt IDs. The existing household worker/access rules and future lifecycle registration still apply. Actual storage withdrawal is separate;historical paid prices are retained on receiving.

Housing records provide purchased empty carriers,kennels,cages,aquariums/terrariums,capacity/size variants and associated supplies. Placement does not conjure an animal,utility,food,permission or ownership. Later actual animal/habitat controllers still need their real body,geometry,occupancy and utilities;this component does not invent missing fish/reptile NPCs or boarding services.

## Feeders and water

Food feeders:10/25/55cup capacity at50/80/120gold. Defaults07:00and19:00;actual selected food servings determine volume. One WOOFY serving is one cup;one cat serving is¼cup. Water dispensers:2/5/10litres at15/25/40gold. Actual local household fixtures provide refill access. Reservoir contents remain finite;drinking debits them.

A placed configured working feeder consumes actual hopper contents and puts actual portions in its tray. Empty/unpowered/full-tray cases create no food. Feeding times,contents and each scheduled receipt persist. Replaying a clock span or reload does not dispense twice. Dispensing is not eating. Players choose to eat;ordinary NPC animals use actual timed meal/drink jobs and reachable food/water. Closed or absent supplies are not remotely consumed. Caretakers load actual accessible owned food rather than receiving invented money or free stock.

## Play,resistance and mastery

`pet-enrichment.js` records actual placed suitable toys,operators,elapsed sessions and interruption/reload. Solo toys are usable while owners are absent;wand/pointer/tug interactions need a real nearby agreed operator. Loaded puzzles consume actual food,and pointers consume actual battery charge. Existing authored Dart toys and paid Priya toys are adopted without a second purchase or duplicate free item.

Owner-approved benefit:actual play gives the player+2on resistance/mastery rolls during play and for30in-game minutes after the last actual play. It is not granted by owning or merely clicking a toy. It does not stack. While a high-influence controlling animal is actively occupied in play,the player also receives advantage;that advantage ends when active distraction ends. Difficulty and opposing Reasoning remain unchanged. `internal-mastery`,feline internal actions and canine form-mind actions/final mastery use the real modifier alongside existing context bonuses. Human/anthropomorphic bodies do not become pet forms. Existing action cooldowns,Resolve costs and permanent-binding safeguards remain.

## Premium diet and cue training

Owner selected50percent standard training success and62.5percent after a continuing premium diet—a25percent relative increase. Two actual premium meals start it;continuing premium meals maintain it,and a standard meal ends it. The next species meal interval bounds the effect. Rapid repeated portions/treats cannot fabricate a continuing diet. Purchasing,loading or owning premium food grants nothing.

`pet-nutrition.js` applies the same rules to actual ordinary NPC bodies and player animal forms. Training probability rolls have actual session receipts and cannot reroll on replay. Existing real practice-time/reward requirements and the chip's2xreinforced-progress rule remain;the new chance applies to eligible cue-learning completion. Existing tests that formerly assumed automatic learning now use a fixed successful random input;separate tests exercise standard/premium probability boundaries and failures. Premium diet supports visible well-nourished condition,not HP restoration,anatomy changes,human speech or obedience. Known trained cues remain distinct from broad human-language comprehension.

## Proactive care and nonverbal invitations

`pet-care-routines.js` registers actual caretaker/body/home/awake/movement adapters. Priya and Nadia use free native household slots;urgent tasks,work,sleep and existing commitments retain priority. Care uses actual nearby toys/brushes and real elapsed time. Player pets receive invitations and can accept,decline or leave. Ordinary NPC pets can choose actual solo play when suitable and use finite feeding stations. Existing assets are reused.

Invitations are readable visual narration:crouching,presenting/rolling a toy,moving a wand or presenting a brush. They require no understood human sentence. Any accompanying speech still passes through the shared animal-comprehension filter. A translator enables comprehension,not human speech back. Accepted brushing uses an actual owned brush and five elapsed minutes;passive brushing does not grant the active-play resistance bonus.

## Verification and limits

Current final source-stable result belongs to `work/pet-catalogue/verification-summary.json` after actual acceptance. Earlier881native/38browser or27/28focused reports are intermediate results,not final proof. Acceptance covers current and future real records,paid quantities/custody,shared groceries/put-away,finite devices,actual play/rolls/premium meals,ordinary NPC feeding,nonverbal invitations,plain equipment,reload and desktop/phone hierarchy. No owner save,paid provider call or publication is used.

Next core work is the remaining boutique staff/location foundation. Extra forms,cursed items and additional dates remain outside this increment. The20gold grooming-service proposal was explicitly withdrawn.
