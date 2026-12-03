# Natural-language interaction — ongoing authoring requirement

Owner direction2026-12-02: natural-language compatibility is a baseline interface requirement throughout the game, including when AI is off. This applies to every new or revised interaction, not just Room F. It supplements existing NPC/form sections and does not renumber their templates. This document is a required design/acceptance contract,not proof that every existing parser already meets it.

Sample utterances illustrate intent and context; they are not required wording. The owner’s corrected term is **natural-language compatible**, with no English-only requirement.

## Player-facing behavior

- Menus and ordinary spoken/typed requests reach the same real native action and the same eligibility,identity,custody,price,consent,time and persistence checks. No player should need a private vocabulary of exact developer commands.
- Recognize ordinary paraphrases,contractions,polite requests and speech-transcribed wording in the actual scene. A question such as “Could you take these heels off me?” can be a request to discuss/assess removal; the question mark must not automatically make it non-actionable. An information question must not itself execute treatment.
- Distinguish an expressed request such as “I'd like these removed” from private thoughts,a hypothetical,a quotation or a negated request. Do not blanket-reject “want to” or polite questions; use meaning and context. Irreversible/paid actions still require actual target-specific offered terms and clear acceptance.
- Resolve “these”,“them”,“that”,“yes please”,“no thanks” and corrections against the actual current item and pending question. If two referents/options remain plausible,ask one short specific clarification before an action. A bare “yes” to an either/or question is not a safe choice.
- Handle finalized speech-transcribed text; do not execute an action from a partial transcript. This does not claim control of the microphone/transcription service. Recognize likely transcription variants only when actual context disambiguates them;otherwise clarify.
- NPCs explain what the player can actually do in normal language. Failed understanding should produce a relevant contextual choice or question,not an unrelated greeting or a silent failure. Help must not advertise unbuilt services as available.
- Character preferences,banter and narration do not choose for the player,charge money,grant knowledge,move an item or complete treatment. Real controller results remain authoritative.

## AI-off dialogue

Author several short character-voiced replies per meaningful intent/state rather than one canned keyword response. Select by actual target,service stage,visible appearance,known facts,relationship/mood and the player's actual choice. Separate factual outcome from optional flavor. Remember recent line IDs per NPC/customer/visit;rerender/reload does not reroll the same event or replay a reward. Player questions and decisions take priority over ambient lines.

Approved NPC knowledge boundaries still apply. Anya's appearance comparisons require actual observation of the original after restoration;current-look compliments require only that visible appearance. Her taste never changes the optional restoration decision. Do not invent traits or turn an ordinary form into a cursed-item target.

## Room F — current contextual input contract

| Ordinary player wording | Intended contextual handling |
| --- | --- |
| “Could you get these heels off me?” / “I'd like some help removing these.” | Resolve actual item and request assessment/consultation;explain real available terms before any paid procedure. |
| “What do these shoes do?” / “Can you tell me about this pair?” | Actual-item information only;no wearing,removal or payment. |
| “I'm the one trapped in here. Can I answer?” | Only Anya's actual consultation response window may provide the original player's permitted answer opportunity. |
| “Go ahead with the removal,but leave me looking like this.” | Request removal while declining restoration;not a cancellation of removal and not acceptance of an undisclosed price. |
| “I'd rather keep this look.” / “No thanks,I like it this way.” | Decline restoration when that actual offer is pending;otherwise record/answer a preference without an unrelated action. |
| “Put me back the way I originally looked.” | Accept the actual restoration offer when eligible;no generic body reset from an unrelated scene. |
| “Yes,please.” / “No,leave me as I am.” | Resolve only the actual clear pending yes/no question;clarify a multi-option offer. |
| “All right,charge me the quoted amount.” | Execute the existing payment only for the actual current valid quote,customer,specialist and ready procedure;never from conversation alone. |
| “Wait,stop for a moment.” / “Can we pause?” | Pause the actual in-progress treatment using its existing progress/custody rules. |
| “Let's carry on.” / “I'm ready to continue.” | Resume the actual paused appointment,with no duplicate payment or outcome. |
| “Actually,no.I want to keep this appearance.” | Apply the latest clear choice before restoration occurs;do not pretend to undo an already completed result. |

Current Room F runtime: `repository-removal-language.js` replaces the narrow parser with contextual native routing. `repository-removal-ui.js` uses those same service functions. Actual optional-restoration choices, original-player consultation and menu/text/reload cases are exercised in `repository-consultation.test.js` and the phone workflow. Current scope/limits:FORM-REPOSITORY-ROOM-F-IMPLEMENTATION.md. This does not claim every older interaction has been upgraded.

## Acceptance coverage for implementation

For each changed interaction,exercise normal menu and composer paths with several ordinary paraphrases,polite request questions,contextual pronouns,follow-up replies and relevant finalized speech variants. Include ambiguous targets,negation,private thoughts,hypotheticals,unrelated conversations,unavailable NPCs,stale quotes/replies and reload/duplicate submission. Check the actual resulting state,price,knowledge and actor response—not only whether a helper found a keyword. Require meaningful AI-off replies and reasonable variation. Do not claim unrestricted natural-language comprehension or perfect speech recognition from a finite test set.
