# Shared authored gift qualification

Actual gift custody,presence,protected-item checks,one-unit transfer,reward and replay receipts remain in `relationship-interactions.give`. NPC-specific qualification never issues an item or directly awards points.

New policies can register `registerGiftPolicy(actorId,{qualify,ready,response})`. Qualification returns a plain resolved category object or null;readiness can further restrict the actual shared presence/body check;response supplies the recipient's authored reaction. These runtime functions must not be stored in the JSON relationship-policy object,which intentionally copies serializable policy data. A future-NPC conformance test demonstrates actual transfer through this same controller.

Sal's authored metadata is `gift:{category,quality,style,fits,tailOpening/tailCompatible,band}`. Categories are cheese,meat,salami,clothing,sunglasses,watch. His quality-bearing foods require good/fine/premium/excellent. Clothes require gaudy style,`fits` containing sal or npc:sal,and explicit tail compatibility/opening. Watch band must be strap. Other NPCs keep their established preferences;these Sal-specific criteria are not silently imposed on them. Metadata may be in an actual item definition or its existing owned garment variant. A name keyword cannot manufacture missing facts.

Do not create vendor stock,quality upgrades,fit claims or purchases merely to make a preferred gift obtainable. Catalogues with no relevant facts remain unqualified. Item and receipt snapshots retain actual provenance;new actions use new event IDs and replays reuse the original ID.
