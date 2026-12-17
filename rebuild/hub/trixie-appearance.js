/* Owner-approved Trixie appearance;no actor,schedule or services created. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./appearance-alignment'):root.EpiAppearanceAlignment);if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTrixieAppearance=api;})(globalThis,function(A){
'use strict';
const record=A.record({
  "id": "npc:trixie",
  "name": "Trixie",
  "bodyType": "anthropomorphic canine",
  "raw": {
    "age": "34",
    "gender": "Female",
    "height": "5 ft 7 in",
    "weight": "150 lb",
    "build": "Medium,lightly athletic frame with a defined waist,moderately rounded hips and some softness."
  },
  "answers": {
    "age": {
      "value": "34"
    },
    "gender": {
      "value": "Female"
    },
    "footSize": {
      "presence": "Present",
      "count": "2",
      "type": "Paws",
      "sizeMode": "Physical measurement",
      "size": "Not applicable",
      "sizingSystem": "Not applicable",
      "length": {
        "value": 8.5,
        "unit": "in"
      },
      "width": "Medium",
      "arch": "Not applicable",
      "sole": "Paw pads",
      "digits": "4",
      "nails": "Claws",
      "covering": "Fur",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "White fur,dark charcoal pads and claws",
      "texture": "Custom",
      "textureCustom": "Soft fur around firm paw pads",
      "markings": "Custom",
      "markingsCustom": "White lower-paw markings"
    },
    "legs": {
      "count": "2",
      "type": "Digitigrade legs",
      "length": "Long",
      "build": "Custom",
      "buildCustom": "Lean athletic legs with lightly defined muscle and distinct canine hocks",
      "covering": "Fur",
      "grooming": "Custom",
      "groomingCustom": "Brushed natural coat with light feathering",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Blue-merle upper legs,copper points and white lower paws",
      "inseam": {
        "value": 31,
        "unit": "in"
      }
    },
    "hips": {
      "width": "Medium",
      "shape": "Rounded",
      "proportions": "Fuller",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Blue-gray/black merle with copper and white transitions",
      "circumference": {
        "value": 38.5,
        "unit": "in"
      }
    },
    "buttocks": {
      "size": "Medium",
      "shape": "Rounded",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Merle fur with copper and pale fur near the tail base"
    },
    "waist": {
      "width": "Narrow",
      "abdomen": "Soft",
      "muscle": "Slight",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Merle flanks and pale abdominal fur",
      "circumference": {
        "value": 28.5,
        "unit": "in"
      }
    },
    "back": {
      "width": "Medium",
      "shoulders": "Sloping",
      "back": "Tapered",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Blue-gray and black merle with a pale neck ruff",
      "posture": "Upright",
      "wingsPresence": "Absent",
      "wingsCount": "Not applicable",
      "wingsType": "Not applicable",
      "wingspan": {
        "mode": "Not specified"
      },
      "wingsDetails": "Not applicable",
      "wingsMaterial": "Not applicable",
      "wingsColour": "Not applicable",
      "shoulderWidth": {
        "value": 15.5,
        "unit": "in"
      }
    },
    "chest": {
      "type": "Breasts",
      "cup": "C",
      "size": "Not applicable",
      "shape": "Teardrop",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "White chest fur with merle/copper toward the shoulders",
      "underChest": {
        "value": 32,
        "unit": "in"
      },
      "circumference": {
        "value": 35,
        "unit": "in"
      }
    },
    "arms": {
      "count": "2",
      "type": "Custom",
      "typeCustom": "Anthropomorphic canine arms",
      "length": "Average",
      "muscle": "Slight",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Merle and copper forearms,white fur near the hands",
      "grooming": "Custom",
      "groomingCustom": "Natural neatly brushed fur",
      "armLength": {
        "value": 23,
        "unit": "in"
      }
    },
    "hands": {
      "count": "2",
      "type": "Paws",
      "size": "Average",
      "width": "Average",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "White furred backs,dark charcoal palm pads"
    },
    "fingers": {
      "count": "5",
      "length": "Average",
      "thickness": "Slender",
      "nails": "Claws",
      "nailLength": "Short",
      "nailShape": "Custom",
      "nailShapeCustom": "Gently curved with tidy rounded tips",
      "nailColour": "Custom",
      "nailColourCustom": "Dark charcoal",
      "nailMaterial": "Custom",
      "nailMaterialCustom": "Canine keratin",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "White fur and dark exposed pads"
    },
    "voice": {
      "neck": "Slender",
      "pitch": "Custom",
      "pitchCustom": "Alto,mid-to-low range",
      "quality": "Custom",
      "qualityCustom": "Warm,clear tone with a measured speaking pace",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "White and copper fur with a natural neck ruff"
    },
    "face": {
      "shape": "Custom",
      "shapeCustom": "Australian Shepherd head with a medium-length tapered canine muzzle",
      "jaw": "Tapered",
      "chin": "Custom",
      "chinCustom": "Subtle canine chin beneath the lower muzzle",
      "cheeks": "Softly rounded",
      "noseSize": "Average",
      "noseShape": "Custom",
      "noseShapeCustom": "Broad black canine nose",
      "lipFullness": "Thin",
      "lipShape": "Custom",
      "lipShapeCustom": "Natural canine lip line and short tidy jowls",
      "salivation": "Average",
      "facialHair": "Custom",
      "facialHairCustom": "Natural muzzle fur and whiskers",
      "complexion": [
        {
          "kind": "Custom",
          "detail": "White facial blaze,copper brow/cheek points and blue-merle patches",
          "location": "Face,brows and cheeks",
          "prominence": "Distinct"
        }
      ],
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Blue-gray/black merle,white blaze and copper points"
    },
    "eyes": {
      "count": "2",
      "size": "Average",
      "shape": "Almond",
      "iris": "Brown",
      "leftIris": "Not applicable",
      "rightIris": "Not applicable",
      "sclera": "Normal",
      "material": "Custom",
      "materialCustom": "Biological canine eye tissue"
    },
    "ears": {
      "count": "2",
      "size": "Average",
      "shape": "Custom",
      "shapeCustom": "Triangular,semi-raised ears with naturally folded tips",
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and cartilage",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Merle/copper fur,with pink inner skin beneath the fur"
    },
    "hair": {
      "length": "Medium",
      "colour": "Custom",
      "colourCustom": "Blue-merle gray and black,with white/copper around the face",
      "texture": "Wavy",
      "density": "Dense",
      "style": "Custom",
      "styleCustom": "Natural crown fur with feathering around ears and neck",
      "material": "Fur"
    },
    "skin": {
      "material": "Custom",
      "materialCustom": "Fur-covered biological skin and tissue",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Blue-merle gray/black,copper points and white blaze/chest/paws",
      "texture": "Soft",
      "markings": [
        {
          "kind": "Custom",
          "detail": "Australian Shepherd merle mottling,copper points and white patches",
          "location": "Head,trunk and limbs",
          "prominence": "Distinct"
        }
      ],
      "bodyHair": "Custom",
      "bodyHairCustom": "Dense medium-length double coat;longer feathering at chest,ears,legs and tail"
    },
    "genitalAnatomy": {
      "configuration": "Vulval anatomy",
      "length": {
        "mode": "Not specified"
      },
      "testes": "Not applicable",
      "tightness": "Not specified",
      "puffiness": "None",
      "swelling": "None",
      "viscosity": "Not specified",
      "variation": "None",
      "grooming": "Natural",
      "material": "Custom",
      "materialCustom": "Biological skin and mucosal tissue with natural surrounding fur",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Pink and naturally pigmented skin beneath merle/pale fur"
    },
    "scent": {
      "natural": "Custom",
      "naturalCustom": "Mild natural canine scent",
      "strength": "Mild",
      "perspiration": "Custom",
      "perspirationCustom": "Primarily paw-pad perspiration;panting assists cooling",
      "temperature": "Warm",
      "traits": [
        "Custom"
      ],
      "traitsCustom": "Warm-blooded,canine scent perception and panting when overheated. Usual grooming scent:light chamomile and clean soap."
    },
    "height": {
      "unit": "imperial",
      "value": 67,
      "raw": {
        "feet": "5",
        "inches": "7"
      }
    },
    "weight": {
      "unit": "imperial",
      "value": 150,
      "raw": {
        "lb": "150"
      }
    },
    "build": {
      "value": "Medium,lightly athletic frame with a defined waist,moderately rounded hips and some softness."
    },
    "tail": {
      "presence": "Present",
      "description": "Custom",
      "descriptionCustom": "One full-length,thickly feathered Australian Shepherd tail,carried low with a gentle curve",
      "material": "Custom",
      "materialCustom": "Fur-covered biological tail",
      "surfaceColour": "Custom",
      "surfaceColourCustom": "Merle,copper and pale feathering matching the approved portrait"
    }
  },
  "exact": {
    "inseam": 31,
    "hips": 38.5,
    "waist": 28.5,
    "shoulderWidth": 15.5,
    "underChest": 32,
    "chest": 35,
    "armLength": 23
  },
  "source": [
    "Owner approved complete24-fieldappearance proposal16December2026;approved portrait retained unchanged"
  ],
  "notes": [
    "Full24fields/142activesubfields owner-approved;conditional N/A and intimate functional Not specified retained.",
    "Anthropomorphic canine anatomy uses explicit approved measurements;no human reference estimates.",
    "No clothing ownership,inventory,abilities,rarity,personality,routine,roomaccess or treatment is granted by appearance."
  ]
});
record.status='Owner-approved complete appearance;connected locally;publication held';
record.overview='Trixie is a 34-year-old female anthropomorphic Australian Shepherd, 5 feet 7 inches and 150 pounds, with a medium athletic build, defined waist, blue-merle/copper/white double coat, brown eyes, folded ear tips, a feathered tail and bare digitigrade canine paws.';
record.portrait=Object.freeze({src:'assets/character-art-review/trixie-v1.png',width:1536,height:1024,alt:'Approved full-body portrait of Trixie,the Australian Shepherd treatment specialist'});
record.communication='Warm,clear alto in the middle-to-low range,with a measured speaking pace. Regional accent is not specified.';
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
return freeze(record);
});
